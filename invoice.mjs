
const euros = new Intl.NumberFormat("de-DE", {style:"currency", currency:"EUR"});
const money = cents => euros.format(cents / 100).replace(/\u00a0/g, " ");

function decimal(value) {
  const clean = value.trim().replace(/\s/g, "");
  const normalized = clean.includes(",") ? clean.replace(/\./g, "").replace(",", ".") : clean;
  return /^\d{1,7}(?:\.\d{1,3})?$/.test(normalized) ? Number(normalized) : NaN;
}

export function parseInvoiceMetadata(text) {
  const clean = text.replace(/[–—−]/g, "-");
  const numberMatch = /\b(?:rechn?ung(?:s)?|quittung(?:s)?|beleg)\s*[-.]?\s*(?:nr\.?|nummer)[\s:#.]*(?:\r?\n[ \t]*)?([A-Z0-9@][A-Z0-9@./-]*(?:[ \t]*[-/][ \t]*[A-Z0-9]+)*)/i.exec(clean);
  let number = numberMatch?.[1].replace(/\s/g, "").replace(/^@(?=\d)/, "0") || "";
  if (!/\d/.test(number) || number.includes("@") || number.length > 60) number = "";

  function readDate(label) {
    const value = new RegExp(label + String.raw`[ \t:.,;]*(?:\r?\n[ \t]*)?(\d{1,2})[ \t]*[./-][ \t]*(\d{1,2})[ \t]*[./-][ \t]*(\d{4}|\d{2})(?!\d)`, "im").exec(clean);
    if (!value) return "";
    const [, day, month, year] = value;
    const iso = (year.length === 2 ? "20" + year : year) + "-" + month.padStart(2, "0") + "-" + day.padStart(2, "0");
    const date = new Date(iso + "T00:00:00Z");
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === iso ? iso : "";
  }
  const paid = /\b(?:karten\s*zahlung|bar\s*zahlung|bereits bezahlt)\b/i.test(clean);
  const receiptDate = paid ? readDate(String.raw`^[ \t]*(?=\d{1,2}[./-]\d{1,2}[./-]\d{2,4}[,.]?[ \t]+\d{1,2}:\d{2})`) : "";
  return {
    number,
    date: readDate(String.raw`^[ \t]*(?:rechnungs|quittungs|beleg)[ \t-]*datum\b`) || readDate(String.raw`^[ \t]*datum\b`) || receiptDate,
    serviceDate: readDate(String.raw`^[ \t]*(?:liefer(?:ungs)?[ \t/-]*(?:leistungs[ \t-]*)?|leistungs[ \t-]*)datum\b`) || receiptDate,
    payment: paid ? "paid" : /\büberweisung\b/i.test(clean) ? "open" : ""
  };
}

export function parseInvoice(text) {
  const lines = text.split(/\r?\n/).map(line => line.trim().replace(/(\d)\s*[,;:]\s*(\d{2})(?!\d)/g, "$1,$2"));
  const taxLine = /^(?:([A-Z])\s+)?(0|7|19)\s*%?\s+([\d.]+,\d{2})\s+([\d.]+,\d{2})\s+([\d.]+,\d{2})(?:\s+.*)?$/i;
  const sourceTaxes = [];
  for (const line of lines) {
    const tax = taxLine.exec(line);
    if (!tax) continue;
    const [, code, rate, net, vat, gross] = tax;
    const [netCents, vatCents, grossCents] = [net, vat, gross].map(value => Math.round(decimal(value) * 100));
    if (netCents + vatCents === grossCents) sourceTaxes.push({code:code?.toUpperCase(), rate, net:netCents, vat:vatCents, gross:grossCents});
  }
  const taxRates = [...new Set(sourceTaxes.map(tax => tax.rate))];
  const rows = [];
  const toCents = value => /^\d+$/.test(value) ? Number(value) : Math.round(decimal(value) * 100);
  for (const line of lines) {
    if (taxLine.test(line)) continue;
    const receipt = /^[._| ]*([\dIl|]+)\s*[x×]\s*(.+)$/u.exec(line);
    const prices = receipt && /(?<![\d.,])([\d.]+,\d{2})\s*[€e¢]?\s+([\d.]+,\d{2})\s*[€e¢]?\s*([A-Z]{1,2})?\s*$/.exec(receipt[2]);
    const table = /^(\S.*?)\s+(\d+(?:[,.]\d+)?)\s*(?:x|×)?\s+([\d.,]+)\s*€?\s+([\d.,]+)\s*€?$/.exec(line);
    if (!receipt && !table) continue;
    const [description, quantity, price, total, code] = receipt
      ? [receipt[2].slice(0, prices?.index).replace(/[\s._|~=–—«*:+(-]+$/g, ""), receipt[1].replace(/[Il|]/g, "1"), prices?.[1] || "", prices?.[2] || "", prices?.[3]]
      : table.slice(1);
    if (!/\p{L}/u.test(description) || /^(rabatt|total|summe|mwst|ust)\b/i.test(description)) continue;
    const cents = toCents(price);
    const lineTotal = toCents(total);
    const originalQuantity = decimal(quantity);
    const quantities = [originalQuantity];
    if (/^\d{3,}$/.test(quantity)) quantities.push(originalQuantity / 100);
    const verifiedQuantity = quantities.find(value => Math.round(value * cents) === lineTotal);
    rows.push({
      description,
      quantity: verifiedQuantity === undefined
        ? (/^\d{3,}$/.test(quantity) ? "" : quantity)
        : String(verifiedQuantity).replace(".", ","),
      price: verifiedQuantity === undefined ? "" : (cents / 100).toFixed(2).replace(".", ","),
      tax: sourceTaxes.find(tax => code && tax.code === code.at(-1))?.rate || (taxRates.length === 1 ? taxRates[0] : "")
    });
  }
  const discount = lines.map(line => /\bRabatt\s*[:=]?\s*[-−]?\s*([\d.]+,\d{2})/i.exec(line)?.[1]).find(Boolean);
  const printedTotal = lines.map(line => /^[~_: .-]*(?:total|gesamtbetrag|endsumme)\s*[:=]*\s*([\d.]+,\d{2})/i.exec(line)?.[1]).find(Boolean);
  return {rows, discount, printedTotal, sourceTaxes};
}

export function invoiceAmounts(rows, discount, sourceTaxes = []) {
  const groups = new Map();
  let total = 0;
  for (const row of rows) {
    const quantity = decimal(row.quantity);
    const price = decimal(row.price);
    if (!(quantity > 0) || !Number.isFinite(price)) throw new Error("Bitte Menge und Einzelpreis aller Positionen prüfen.");
    if (!["0", "7", "19"].includes(row.tax)) throw new Error("Bitte den Steuersatz jeder Position auswählen.");
    row.gross = Math.round((quantity * price + Number.EPSILON) * 100);
    groups.set(row.tax, (groups.get(row.tax) || 0) + row.gross);
    total += row.gross;
  }
  const rebate = Math.round(decimal(discount) * 100);
  if (!Number.isFinite(rebate) || rebate > total || !rows.length) throw new Error("Bitte Positionen und Rabatt prüfen.");
  let grossSoFar = 0;
  let allocated = 0;
  const taxes = [];
  for (const [tax, subtotal] of groups) {
    grossSoFar += subtotal;
    const allocation = total ? Math.round(rebate * (grossSoFar / total)) : 0;
    const gross = subtotal - (allocation - allocated);
    allocated = allocation;
    const net = Math.round(gross * 100 / (100 + Number(tax)));
    const original = sourceTaxes.find(row => row.rate === tax && row.gross === gross);
    taxes.push([tax + " %", money(original?.net ?? net), money(original?.vat ?? gross - net), money(gross)]);
  }
  return {total, rebate, taxes};
}

function scoreScan(text) {
  const {rows, discount, printedTotal, sourceTaxes} = parseInvoice(text);
  let balanced = false;
  try {
    const amounts = invoiceAmounts(rows, discount || "0", sourceTaxes);
    const original = printedTotal ? Math.round(decimal(printedTotal) * 100)
      : sourceTaxes.reduce((sum,tax) => sum + tax.gross, 0);
    balanced = original > 0 && original === amounts.total - amounts.rebate;
  } catch {
    // An incomplete scan remains available for manual review.
  }
  const metadata = parseInvoiceMetadata(text);
  return {balanced, score: (balanced ? 10000 : 0) + rows.filter(row => row.price).length * 10
    + Number(Boolean(metadata.number)) + Number(Boolean(metadata.date)) + Number(Boolean(sourceTaxes.length))};
}

function invoicePdf(fields, rows, amounts) {
  const Pdf = window.jspdf?.jsPDF;
  if (!Pdf) throw new Error("PDF-Modul konnte nicht geladen werden.");
  const pdf = new Pdf();
  if (!pdf.autoTable) throw new Error("PDF-Tabellenmodul konnte nicht geladen werden.");
  const germanDate = date => date.split("-").reverse().join(".");
  pdf.setFontSize(11);
  pdf.text([
    "Pizzeria Ristorante Matteo GmbH", "Hunsrückenstraße 21 · 40213 Düsseldorf",
    "rechnung@ez-buero.de · 0211 86930015"
  ], 195, 21, {align:"right"});
  let y = 53;
  for (const name of ["recipient", "street", "city"]) {
    const lines = pdf.splitTextToSize(fields.get(name).trim(), 130);
    pdf.text(lines, 15, y);
    y += lines.length * 5;
  }
  pdf.setFontSize(16);
  pdf.text("Rechnung", 15, y += 12);
  pdf.setFontSize(10);
  pdf.text(pdf.splitTextToSize("Rechnungsnummer: " + fields.get("number").trim(), 180), 15, y += 8);
  pdf.text("Rechnungsdatum: " + germanDate(fields.get("date")), 15, y += 10);
  pdf.text("Liefer- / Leistungsdatum: " + germanDate(fields.get("serviceDate")), 15, y += 6);
  const options = {margin:{left:15,right:15,bottom:29}, styles:{fontSize:9}, headStyles:{fillColor:[128,32,31]}};
  pdf.autoTable({
    ...options, startY:y+7,
    head:[["Bezeichnung", "Menge", "Einzelpreis brutto", "MwSt.", "Gesamt brutto"]],
    body:rows.map(row => [row.description, row.quantity, money(Math.round(decimal(row.price) * 100)), row.tax + " %", money(row.gross)])
  });
  pdf.autoTable({
    ...options, startY:pdf.lastAutoTable.finalY+6,
    head:[["MwSt.-Satz", "Netto", "Umsatzsteuer", "Brutto"]],
    body:amounts.taxes
  });
  y = pdf.lastAutoTable.finalY + 9;
  if (y > 229) {
    pdf.addPage();
    y = 21;
  }
  pdf.text("Zwischensumme brutto: " + money(amounts.total), 195, y, {align:"right"});
  pdf.text("Rabatt: " + money(amounts.rebate), 195, y += 6, {align:"right"});
  pdf.setFont("helvetica","bold");
  pdf.text("Gesamtbetrag: " + money(amounts.total - amounts.rebate), 195, y += 7, {align:"right"});
  pdf.setFont("helvetica","normal");
  pdf.text(fields.get("payment") === "paid" ? "Bereits bezahlt." : "Bitte überweisen Sie den Gesamtbetrag unter Angabe der Rechnungsnummer.", 15, y + 10);
  pdf.setFontSize(8);
  for (let page = 1; page <= pdf.getNumberOfPages(); page++) {
    pdf.setPage(page);
    pdf.text([
      "Pizzeria Ristorante Matteo GmbH · Sitz Düsseldorf · Geschäftsführer Etem Zejnelji",
      "HRB 88084 · USt-IdNr. DE326725186 · Stadtsparkasse Düsseldorf",
      "IBAN DE09 3005 0110 1009 3524 67 · BIC DUSSDEDDXXX",
      "Seite " + page + " / " + pdf.getNumberOfPages()
    ], 15, 273);
  }
  return pdf.output("blob");
}

export function receiptPaperBounds(data, width, height) {
  const columnIsPaper = x => {
    let count = 0;
    for (let sample = 1; sample <= 19; sample++) {
      const index = (Math.floor(height * sample / 20) * width + x) * 4;
      const r = data[index], g = data[index + 1], b = data[index + 2];
      if (g > 122 && r - b < 43 && Math.abs(r - g) < 27) count++;
    }
    return count >= 12;
  };
  if (!columnIsPaper(Math.floor(width / 2))) return null;
  let left = Math.floor(width / 2), right = left;
  while (left > 0 && columnIsPaper(left - 1)) left--;
  while (right < width - 1 && columnIsPaper(right + 1)) right++;
  const span = right - left + 1;
  if (span < width * .24 || span > width * .91 || height < span * 1.4) return null;
  const padding = Math.ceil(span * .017);
  return [Math.max(0, left - padding), Math.min(width, right + 1 + padding)];
}

function prepareReceiptPhoto(canvas, threshold = 171) {
  if (!canvas?.getContext) return null;
  const context = canvas.getContext("2d", {willReadFrequently:true});
  const {width, height} = canvas;
  const bounds = receiptPaperBounds(context.getImageData(0, 0, width, height).data, width, height);
  if (!bounds) return null;
  const [left, right] = bounds;
  const output = document.createElement("canvas");
  output.width = right - left;
  output.height = height;
  const target = output.getContext("2d", {willReadFrequently:true});
  target.drawImage(canvas, left, 0, output.width, height, 0, 0, output.width, height);
  const pixels = target.getImageData(0, 0, output.width, height);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const gray = .299 * pixels.data[i] + .587 * pixels.data[i + 1] + .114 * pixels.data[i + 2];
    pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = gray < threshold ? 0 : 255;
  }
  target.putImageData(pixels, 0, 0);
  return output;
}

export function setupInvoice({canUse, preparePhoto}) {
  const byId = id => document.getElementById(id);
  const form = byId("invoiceForm");
  const rowsNode = byId("invoiceRows");
  const photo = byId("invoicePhoto");
  const metadataEdit = byId("invoiceMetadataEdit");
  const metadataSummary = byId("invoiceMetadata");
  const metadataFields = {number:"Rechnungsnummer", date:"Rechnungsdatum", serviceDate:"Liefer- / Leistungsdatum"};
  let hasScanned = false;
  let sourceTaxes = [];
  function showMetadata() {
    metadataSummary.hidden = !hasScanned;
    metadataSummary.textContent = hasScanned ? Object.entries(metadataFields).map(([name,label]) => {
      const value = form.elements[name].value;
      return label + " " + (name !== "number" && value ? value.split("-").reverse().join(".") : value || "fehlt");
    }).join(" · ") : "";
    const taxes = byId("invoiceOriginalTax");
    taxes.hidden = !sourceTaxes.length;
    taxes.textContent = sourceTaxes.map(tax => tax.rate + " % · Netto " + money(tax.net)
      + " · MwSt. " + money(tax.vat) + " · Brutto " + money(tax.gross)).join(" / ");
  }
  form.addEventListener("invalid", event => {
    if (metadataEdit.contains(event.target)) metadataEdit.open = true;
  }, true);
  const status = byId("invoiceStatus");
  const actions = ["invoicePreview", "invoiceDownload", "invoiceShare"].map(byId);
  let file, pdfUrl, photoUrl, session = 0, loadingOcr;
  const getRows = () => [...rowsNode.children].map(node => Object.fromEntries(
    [...node.querySelectorAll("input,select")].map(input => [input.name, input.value.trim()])
  ));
  function refresh() {
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    file = pdfUrl = null;
    actions.forEach(button => button.disabled = true);
    byId("invoiceChecked").checked = false;
    const total = byId("invoiceTotal");
    try {
      const amounts = invoiceAmounts(getRows(), form.elements.discount.value);
      total.textContent = "Gesamtbetrag " + money(amounts.total - amounts.rebate);
    } catch {
      total.textContent = "";
    }
  }
  function addRow(values = {}) {
    const row = byId("invoiceLine").content.firstElementChild.cloneNode(true);
    for (const input of row.querySelectorAll("input,select")) input.value = values[input.name] ?? "";
    row.querySelector("button").onclick = () => {
      row.remove();
      if (!rowsNode.children.length) addRow();
      refresh();
    };
    rowsNode.append(row);
    return row;
  }
  function loadOcr() {
    if (window.Tesseract) return Promise.resolve();
    return loadingOcr ??= new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js";
      script.onload = resolve;
      script.onerror = () => {
        script.remove();
        reject(new Error("Texterkennung konnte nicht geladen werden."));
      };
      document.head.append(script);
    }).catch(error => {
      loadingOcr = null;
      throw error;
    });
  }
  photo.addEventListener("change", async () => {
    const image = photo.files[0];
    if (!canUse() || !image) return;
    if (getRows().some(row => row.description) && !confirm("Vorhandene Positionen durch die Erkennung ersetzen?")) {
      photo.value = "";
      return;
    }
    const scan = ++session;
    hasScanned = false;
    sourceTaxes = [];
    form.elements.printedTotal.value = "";
    form.elements.payment.value = "";
    for (const name of Object.keys(metadataFields)) form.elements[name].value = "";
    metadataEdit.open = false;
    showMetadata();
    refresh();
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    photoUrl = URL.createObjectURL(image);
    byId("invoiceImage").src = photoUrl;
    byId("invoiceText").textContent = "";
    byId("invoiceReference").hidden = false;
    status.textContent = "Foto wird auf diesem Gerät gelesen …";
    photo.disabled = true;
    let worker;
    try {
      await loadOcr();
      worker = await window.Tesseract.createWorker("deu+eng", 1, {
        logger: message => {
          if (scan === session && message.status === "recognizing text") {
            status.textContent = "Foto wird gelesen … " + Math.round(message.progress * 100) + " %";
          }
        }
      });
      const prepared = await preparePhoto(image);
      const receipt = prepareReceiptPhoto(prepared);
      if (receipt) await worker.setParameters({tessedit_pageseg_mode:"6"});
      let result = await worker.recognize(receipt || prepared);
      if (receipt) {
        const first = scoreScan(result.data.text);
        if (!first.balanced) {
          const second = await worker.recognize(prepareReceiptPhoto(prepared, 174));
          if (scoreScan(second.data.text).score > first.score) result = second;
        }
      }
      if (scan !== session || !canUse()) return;
      byId("invoiceText").textContent = result.data.text;
      const parsed = parseInvoice(result.data.text);
      const metadata = parseInvoiceMetadata(result.data.text);
      sourceTaxes = parsed.sourceTaxes;
      form.elements.printedTotal.value = parsed.printedTotal || (sourceTaxes.length
        ? (sourceTaxes.reduce((sum,tax) => sum + tax.gross, 0) / 100).toFixed(2).replace(".", ",") : "");
      for (const [name,value] of Object.entries(metadata)) form.elements[name].value = value;
      hasScanned = true;
      showMetadata();
      rowsNode.replaceChildren();
      parsed.rows.forEach(addRow);
      if (!parsed.rows.length) addRow();
      form.elements.discount.value = parsed.discount || "0,00";
      refresh();
      status.textContent = parsed.rows.length
        ? parsed.rows.length + " Position(en) erkannt. Mit dem Original vergleichen und fehlende Positionen ergänzen."
        : "Keine Positionen erkannt. Originalfoto öffnen und Positionen manuell eingeben.";
    } catch {
      if (scan === session) status.textContent = "Foto konnte nicht gelesen werden. Anderes Foto wählen oder Positionen manuell eingeben.";
    } finally {
      if (scan === session) {
        photo.disabled = false;
        photo.value = "";
      }
      if (worker) await worker.terminate().catch(() => {});
    }
  });
  byId("invoiceAdd").onclick = () => {
    addRow().querySelector("input").focus();
    refresh();
  };
  form.addEventListener("input", event => {
    if (Object.hasOwn(metadataFields, event.target.name)) showMetadata();
    if (event.target !== byId("invoiceChecked") && event.target !== photo) refresh();
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!canUse() || photo.disabled) return;
    try {
      const fields = new FormData(form);
      for (const key of ["number","recipient","street","city"]) {
        if (!fields.get(key).trim()) throw new Error("Bitte Rechnungsnummer und Empfänger vollständig eingeben.");
      }
      const rows = getRows();
      if (rows.some(row => !row.description)) throw new Error("Bitte jede Position beschreiben.");
      const amounts = invoiceAmounts(rows, fields.get("discount"), sourceTaxes);
      const printed = fields.get("printedTotal").trim();
      if (printed && Math.round(decimal(printed) * 100) !== amounts.total - amounts.rebate) {
        metadataEdit.open = true;
        throw new Error("Die Summe der Positionen stimmt nicht mit dem Bon überein. Bitte Positionen, Rabatt und Bon-Gesamtbetrag vergleichen.");
      }
      const blob = invoicePdf(fields, rows, amounts);
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
      const number = fields.get("number").trim().replace(/[^a-zA-Z0-9._-]+/g, "-");
      file = new File([blob], "Rechnung-" + number + ".pdf", {type:"application/pdf"});
      pdfUrl = URL.createObjectURL(file);
      actions.forEach(button => button.disabled = false);
      status.textContent = "PDF fertig. Vor dem Versand kannst du es ansehen.";
    } catch (error) {
      status.textContent = error.message;
    }
  });
  actions[0].onclick = () => {
    if (canUse() && pdfUrl) window.open(pdfUrl, "_blank", "noopener");
  };
  function download() {
    if (!canUse() || !file) return;
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = file.name;
    document.body.append(link);
    link.click();
    link.remove();
  }
  actions[1].onclick = download;
  actions[2].onclick = async () => {
    if (!canUse() || !file) return;
    if (navigator.share && navigator.canShare?.({files:[file]})) {
      try {
        await navigator.share({files:[file], title:file.name});
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }
    download();
    status.textContent = "PDF heruntergeladen. Bitte in deiner E-Mail-App als Anhang auswählen.";
  };
  addRow();
  return () => {
    session++;
    form.reset();
    sourceTaxes = [];
    hasScanned = false;
    metadataEdit.open = false;
    showMetadata();
    photo.disabled = false;
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    photoUrl = null;
    byId("invoiceImage").removeAttribute("src");
    byId("invoiceText").textContent = "";
    byId("invoiceReference").hidden = true;
    status.textContent = "";
    rowsNode.replaceChildren();
    addRow();
    refresh();
  };
}

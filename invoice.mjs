
const matteoLogo = "data:image/jpeg;base64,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";
const invoiceEmailSubject = "Rechnung von Pizzeria Ristorante Matteo GmbH";
const euros = new Intl.NumberFormat("de-DE", {style:"currency", currency:"EUR"});
const money = cents => euros.format(cents / 100).replace(/\u00a0/g, " ");

function decimal(value) {
  const clean = value.trim().replace(/\s/g, "");
  const normalized = clean.includes(",") ? clean.replace(/\./g, "").replace(",", ".") : clean;
  return /^\d{1,7}(?:\.\d{1,3})?$/.test(normalized) ? Number(normalized) : NaN;
}

export function parseInvoiceMetadata(text) {
  const clean = text.replace(/[–—−]/g, "-").replace(
    /(\b(?:rechn?ung|recnung|rechuna)\s+nr\.)[ \t]+3[ \t]+(?=\d{4,12}[ \t]*(?:[|.]|$))/gim,"$1: ");
  const numberMatch = /\b(?:rechnung(?:s)?|rechung(?:s)?|recnung(?:s)?|rechuna|rechn\.?|quittung(?:s)?|beleg)\s*[-.]?\s*(?:nr\.?|nummer|#)[\s:#.=+]*(?:\r?\n[ \t]*)?([A-Z0-9@][A-Z0-9@./-]*(?:[ \t]*[-/][ \t]*[A-Z0-9]+)*)/i.exec(clean);
  const tillNumber = /^\s*(?:rechun[ge]?|rechnun[ge]?)\s*[-.]?\s*(?:[NM]r\.?)\s*[:.]?\s*(\d{4,12})(?![\d/.,-])\s*$/im.exec(clean)?.[1];
  let number = (numberMatch?.[1] || tillNumber || "").replace(/\s/g, "").replace(/^@(?=\d)/, "0");
  if (!/\d/.test(number) || number.includes("@") || number.length > 60) number = "";
  // OCR often inserts spaces inside the printed "Rechung Nr." label and digits.
  const tillHeader = clean.split(/\r?\n/).slice(0,30);
  const numberCandidates = new Set();
  for(let i=0;i<tillHeader.length;i++){
    const compact = tillHeader[i].replace(/[ \t]/g,"");
    const match = /(?:re[cg][hknm]{1,3}u[nm]g|rech[nm]?[uv][nm]g|rechnung|rechung|rechn|beleg)(?:s)?[.\-]*(?:n[rn]|mr|nummer)[.:#=\-]*([0-9OIlSB]{4,12})(?![0-9A-Za-z/])/i.exec(compact);
    if(match) numberCandidates.add(match[1].replace(/O/gi,"0").replace(/[Il]/g,"1").replace(/S/gi,"5").replace(/B/g,"8"));
    const relaxed = /(?:re[cg][a-z]{2,7}|rechn)[.:_-]*(?:n[rn]|mr|nr|n\.)[.:#=\-]*([0-9]{4,12})(?![0-9A-Za-z/])/i.exec(compact);
    if(relaxed) numberCandidates.add(relaxed[1]);
  }
  if(!number && numberCandidates.size===1) number=[...numberCandidates][0];

  function readDate(label) {
    const value = new RegExp(label + String.raw`[ \t:.,;]*(?:\r?\n[ \t]*)?(\d{1,2})[ \t]*[./-][ \t]*(\d{1,2})[ \t]*[./-][ \t]*(\d{4}|\d{2})(?!\d)`, "im").exec(clean);
    if (!value) return "";
    const [, day, month, year] = value;
    const iso = (year.length === 2 ? "20" + year : year) + "-" + month.padStart(2, "0") + "-" + day.padStart(2, "0");
    const date = new Date(iso + "T00:00:00Z");
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === iso ? iso : "";
  }
  const paid = /\b(?:karten\s*[-.]?\s*zahlung|bar\s*[-.]?\s*zahlung|bereits bezahlt)\b/i.test(clean);
  const tillReceipt = paid || /^\s*(?:tisch|kellner|kasse)\s*[:#]/im.test(clean)
    || (number && /^\s*[\dIl|]+\s*[x×]\s+\S/im.test(clean));
  // Till receipts often print an unlabeled date and time; OCR may lose punctuation.
  const dateHeader = clean.split(/\r?\n/).slice(0,30).join("\n");
  const dateCandidates = [...dateHeader.matchAll(/(?:^|[^\d/])(\d{1,2})[ \t]*[.,/-][ \t]*(\d{1,2})[ \t]*[.,/-][ \t]*(20\d{2}|\d{2})(?![\d/])/gm)].map(m => {
    const iso = (m[3].length===2?"20"+m[3]:m[3])+"-"+m[2].padStart(2,"0")+"-"+m[1].padStart(2,"0");
    const d = new Date(iso+"T00:00:00Z");
    return Number.isFinite(d.getTime()) && d.toISOString().slice(0,10)===iso ? iso : "";
  }).filter(Boolean);
  const datedTime = /(?:^|[^\d/])(\d{1,2})[ \t]*[.,/-][ \t]*(\d{1,2})[ \t]*[.,/-][ \t]*(20\d{2}|\d{2})[ \t,.;]*(?:\r?\n[ \t]*)?\d{1,2}[ \t]*[:.][ \t]*\d{2}(?!\d)/m.exec(dateHeader);
  let pairedDate = "";
  if(datedTime){
    const iso=(datedTime[3].length===2?"20"+datedTime[3]:datedTime[3])+"-"+datedTime[2].padStart(2,"0")+"-"+datedTime[1].padStart(2,"0");
    if(dateCandidates.includes(iso)) pairedDate=iso;
  }
  const receiptDate = pairedDate || (tillReceipt && new Set(dateCandidates).size===1 ? dateCandidates[0] : "");
  const time = /\b(?:[01]?\d|2[0-3])\s*:\s*[0-5]\d(?:\s*:\s*[0-5]\d)?\b/.exec(clean)?.[0]?.replace(/\s/g,"") || "";
  const labeledTax = /\b(?:steue[r]?\s*[-.]?\s*(?:nr\.?|nummer)|st\.?\s*[-.]?\s*nr\.?)\s*[:=]?\s*(\d{2,4}\s*[/|]\s*\d{3,5}\s*[/|]\s*\d{3,6})/i.exec(clean)?.[1];
  const header = clean.split(/^\s*(?:rechn?ung|quittung|beleg)\b/im)[0].split(/\r?\n/).slice(0,12).join("\n");
  const headerTax = /^\s*(\d{2,4}\s*[/|]\s*\d{3,5}\s*[/|]\s*\d{3,6})\s*$/m.exec(header)?.[1];
  const taxNumber = (labeledTax || headerTax || "").replace(/\s/g,"").replace(/\|/g,"/");
  return {
    number, time, taxNumber, paymentMethod: /\bkarten\s*[-.]?\s*zahlung\b/i.test(clean) ? "Kartenzahlung" : /\bbar\s*[-.]?\s*zahlung\b/i.test(clean) ? "Barzahlung" : "",
    date: readDate(String.raw`^[ \t]*(?:rechnungs?|rechungs?|quittungs?|beleg)[ \t.-]*datum\b`) || readDate(String.raw`^[ \t]*datum\b`) || receiptDate,
    serviceDate: readDate(String.raw`^[ \t]*(?:liefer(?:ungs)?[ \t/-]*(?:leistungs[ \t-]*)?|leistungs[ \t-]*)datum\b`) || receiptDate,
    payment: paid ? "paid" : /\büberweisung\b/i.test(clean) ? "open" : ""
  };
}

function normalizeReceiptName(name) {
  const key = name.normalize("NFKC").toLocaleLowerCase("de").replace(/[^\p{L}\p{N}|!]/gu,"");
  if (/^pizzasalam[iı1l|!]$/.test(key)) return "Pizza Salami";
  if (["extrakopen","extrakapen","extrakapern"].includes(key)) return "Extra Kapern";
  return name;
}
function normalizeReceiptMoney(line) {
  return line
    .replace(/(^|[^\d.,])([Il|\]])(?=\s*[,.;:‚]\s*\d{2}(?!\d))/g, (_, prefix) => prefix + "1")
    .replace(/(\d)\s*[,.;:‚]\s*(\d{2})(?![\d.,])/g, "$1,$2")
    .replace(/(\d+)\s+(\d{2})\s*(?=[€¢])/g, "$1,$2");
}

export function parseInvoice(text) {
  const lines = text.split(/\r?\n/).map(line => normalizeReceiptMoney(line.trim()));
  const taxLine = /^[=~_ .|:-]*(?:([A-Z])[A-Z]?\s*)?(0|7|19)\s*%?\s+([\d.]+,\d{2})\s*€?\s+([\d.]+,\d{2})\s*€?\s+([\d.]+,\d{2})(?:\s*€)?(?:\s+.*)?$/i;
  const totalLine = /^[~_: .-]*(?:total|gesamtbetrag|endsumme)\s*[:=]*\s*([\d.]+,\d{2})/i;
  const footerStart = lines.findIndex(line => totalLine.test(line)
    || /\bnetto\b.*(?:mw\s*st|umsatzsteuer|brutto|total)/i.test(line));
  const fuzzyTaxLine = /^[=~_ .|:-]*([A-Z])\s*[A-Za-z?%|]+\s+([\d.]+,\d{2})\s*€?\s+([\d.]+,\d{2})\s*€?\s+([\d.]+,\d{2})\s*€?\s*$/i;
  const sourceTaxes = [];
  for (const [index,line] of lines.entries()) {
    const tax = taxLine.exec(line);
    const fuzzy = !tax && footerStart >= 0 && index > footerStart && fuzzyTaxLine.exec(line);
    if (!tax && !fuzzy) continue;
    const [,code,net,vat,gross] = fuzzy || [tax[0],tax[1],tax[3],tax[4],tax[5]];
    const [netCents, vatCents, grossCents] = [net,vat,gross].map(value => Math.round(decimal(value) * 100));
    if (netCents + vatCents !== grossCents) continue;
    const rates = tax ? [tax[2]] : ["0","7","19"].filter(rate =>
      grossCents > 0 && Math.round(grossCents * 100 / (100 + Number(rate))) === netCents);
    if (rates.length === 1) sourceTaxes.push({code:code?.toUpperCase(), rate:rates[0], net:netCents, vat:vatCents, gross:grossCents});
  }
  const taxRates = [...new Set(sourceTaxes.map(tax => tax.rate))];
  const rows = [];
  const toCents = value => /^\d+$/.test(value) ? Number(value) : Math.round(decimal(value) * 100);
  for (const line of footerStart < 0 ? lines : lines.slice(0,footerStart)) {
    if (taxLine.test(line)) continue;
    const receipt = /^[._| "“”„-]*([\dIl|T]+)\s*[x×%]\s*(.+)$/iu.exec(line);
    const prices = receipt && /(?<![\d.,])([\d.]+,\d{2})\s*[€e¢]?\s+([\d.]+,\d{2})\s*[€e¢]?\s*([A-Z]{1,2}|\d)?\s*$/.exec(receipt[2]);
    const table = /^(\S.*?)\s+(\d+(?:[,.]\d+)?)\s*(?:x|×)?\s+([\d.,]+)\s*€?\s+([\d.,]+)\s*€?$/.exec(line);
    if (!receipt && !table) continue;
    const firstAmount = receipt?.[2].search(/\s+[\dIl|\]]+\s*(?:[,.;:‚]\s*\d{1,2}(?!\d)|[€¢])/);
    const single = receipt && !prices && /(?<![\d.,])([\d.]+,\d{2})\s*[€e¢]?\s*([A-Z]{1,2})?\s*$/.exec(receipt[2]);
    const stop = prices?.index ?? (firstAmount >= 0 ? firstAmount : single?.index);
    const [description, quantity, price, total, code] = receipt
      ? [receipt[2].slice(0, stop).replace(/[\s._|~=–—«*:+„“”()[\]-]+$/g, ""), receipt[1].replace(/[Il|T]/gi, "1"), prices?.[1] || "", prices?.[2] || "", prices?.[3] || single?.[2]]
      : table.slice(1);
    if (!/\p{L}{2}/u.test(normalizeReceiptName(description)) || /^(rabatt|total|summe|mwst|ust)\b/i.test(description)) continue;
    const cents = toCents(price);
    const lineTotal = toCents(total);
    const originalQuantity = decimal(quantity);
    const quantities = [originalQuantity];
    if (/^\d{3,}$/.test(quantity)) quantities.push(originalQuantity / 100);
    if (receipt && /[Il|T]/i.test(receipt[1]) && cents > 0) {
      const printedQuantity = lineTotal / cents;
      if (Number.isInteger(printedQuantity) && printedQuantity >= 1 && printedQuantity <= 99) quantities.push(printedQuantity);
    }
    const verifiedQuantity = quantities.find(value => Math.round(value * cents) === lineTotal);
    const loneAmount = toCents(single?.[1] || "");
    const priceCandidates = [cents, lineTotal / originalQuantity, loneAmount, loneAmount / originalQuantity]
      .filter(value => Number.isInteger(value) && value >= 0);
    rows.push({
      description:normalizeReceiptName(description),
      quantity: verifiedQuantity === undefined
        ? (/^\d{3,}$/.test(quantity) ? "" : quantity)
        : String(verifiedQuantity).replace(".", ","),
      price: verifiedQuantity === undefined ? "" : (cents / 100).toFixed(2).replace(".", ","),
      priceCandidates,
      tax: sourceTaxes.find(tax => code && tax.code === code.at(-1))?.rate || (taxRates.length === 1 ? taxRates[0] : "")
    });
  }
  const discount = lines.map(line => /\bRabatt\s*[:=]?\s*[-−]?\s*([\d.]+,\d{2})/i.exec(line)?.[1]).find(Boolean);
  const printedTotal = lines.map(line => totalLine.exec(line)?.[1]).find(Boolean);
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

export function evaluateInvoiceScan(text) {
  const parsed = parseInvoice(text);
  const {rows, discount, printedTotal, sourceTaxes} = parsed;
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
  const score = (balanced ? 10000 : 0) + rows.filter(row => row.price).length * 10
    + Number(Boolean(metadata.number)) + Number(Boolean(metadata.date)) + Number(Boolean(sourceTaxes.length));
  return {text, parsed, metadata, balanced, score};
}

let qrLibrary;
async function readLocalReceiptQr(canvas) {
  try {
    if (typeof BarcodeDetector !== "undefined") {
      const codes = await new BarcodeDetector({formats:["qr_code"]}).detect(canvas);
      if(codes[0]?.rawValue) return codes[0].rawValue;
    }
  } catch {}
  if(!window.jsQR) {
    qrLibrary ||= new Promise((resolve,reject)=>{
      const script=document.createElement("script");
      script.src="https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js";
      const timer=setTimeout(()=>{script.remove();reject(new Error("QR module timeout"));},8000);
      script.onload=()=>{clearTimeout(timer);resolve();};
      script.onerror=()=>{clearTimeout(timer);script.remove();reject(new Error("QR module unavailable"));};
      document.head.append(script);
    }).catch(e=>{qrLibrary=null;throw e;});
    await qrLibrary;
  }
  const ctx=canvas.getContext("2d",{willReadFrequently:true});
  const data=ctx.getImageData(0,0,canvas.width,canvas.height);
  return window.jsQR(data.data,data.width,data.height,{inversionAttempts:"attemptBoth"})?.data || "";
}
async function readInvoiceScan(worker, image, options) {
  const result = await worker.recognize(image, options);
  const closingLine = result.data.lines?.find(line => /vielen dank|auf wiedersehen/i.test(line.text));
  const tableLine=result.data.lines?.find(line=>/^\s*[|_ -]*tis(?:ch?)?\s*[:#]?\s*[1Il0-9]/i.test(line.text));
  return {...evaluateInvoiceScan(result.data.text), closingBottom:closingLine?.bbox?.y1, tableBox:tableLine?.bbox};
}

function completeSinglePrice(scan, scans) {
  const {rows,discount,printedTotal,sourceTaxes} = scan.parsed;
  const missing = rows.filter(row => !row.price);
  if (missing.length !== 1) return scan;
  const [row] = missing;
  const quantity = decimal(row.quantity);
  if (!(quantity > 0)) return scan;

  const footerTotals = scans.map(candidate => candidate.parsed.sourceTaxes)
    .filter(taxes => taxes.length)
    .map(taxes => taxes.reduce((sum,tax) => sum + tax.gross,0));
  const totals = new Set(footerTotals);
  if (printedTotal) totals.add(Math.round(decimal(printedTotal) * 100));
  if (totals.size !== 1) return scan;
  const [printedGross] = totals;
  const verifiedGross = rows.filter(entry => entry !== row)
    .reduce((sum,entry) => sum + Math.round(decimal(entry.quantity) * decimal(entry.price) * 100),0);
  const targetGross = printedGross + Math.round(decimal(discount || "0") * 100) - verifiedGross;
  if (!(targetGross > 0)) return scan;

  const comparisonName = name => normalizeReceiptName(name).toLocaleLowerCase("de").replace(/[^\p{L}\p{N}]+/gu,"");
  const sameItemPrices = scans.flatMap(candidate => candidate.parsed.rows)
    .filter(entry => entry.price && comparisonName(entry.description) === comparisonName(row.description))
    .map(entry => Math.round(decimal(entry.price) * 100));
  const candidates = [...new Set([...row.priceCandidates,...sameItemPrices])]
    .filter(cents => Math.round(quantity * cents) === targetGross);
  if (candidates.length !== 1) return scan;

  const price = (candidates[0] / 100).toFixed(2).replace(".",",");
  const repaired = rows.map(entry => entry === row ? {...entry,price} : entry);
  const balanced = repaired.every(entry => entry.tax);
  return {...scan, balanced, score:scan.score + 10 + (balanced ? 10000 : 0), parsed:{
    ...scan.parsed, rows:repaired, sourceTaxes
  }};
}

function completeSingleTax(scan, taxReads) {
  const {rows, discount, printedTotal, sourceTaxes} = scan.parsed;
  if (!rows.length || !rows.some(row => !row.tax) || sourceTaxes.length > 1) return scan;
  const gross = rows.reduce((sum,row) => sum + Math.round(decimal(row.quantity) * decimal(row.price) * 100), 0)
    - Math.round(decimal(discount || "0") * 100);
  if (!(gross > 0) || (printedTotal && Math.round(decimal(printedTotal) * 100) !== gross)) return scan;
  // Only accept a single printed VAT group that accounts for the complete receipt.
  if (taxReads.some(taxes => taxes.length > 1 && taxes.reduce((sum,tax) => sum + tax.gross,0) === gross)) return scan;
  const candidates = taxReads.filter(taxes => taxes.length === 1 && taxes[0].gross === gross)
    .map(taxes => taxes[0]).filter(tax => Math.abs(tax.net - Math.round(gross * 100 / (100 + Number(tax.rate)))) <= 1);
  const rate = candidates[0]?.rate;
  if (!rate || candidates.some(tax => tax.rate !== rate) || rows.some(row => row.tax && row.tax !== rate)) return scan;
  return {...scan, balanced:true, score:scan.score + 10000, parsed:{
    ...scan.parsed, rows:rows.map(row => ({...row,tax:rate})), sourceTaxes:[candidates[0]]
  }};
}

export function chooseInvoiceScan(scans) {
  const taxReads = scans.map(scan => scan.parsed.sourceTaxes);
  const completed = scans.map(scan => completeSingleTax(completeSinglePrice(scan,scans),taxReads));
  const best = completed.reduce((previous, scan) => scan.score > previous.score ? scan : previous);
  const metadata = {...best.metadata};
  for (const scan of scans) {
    for (const [field, value] of Object.entries(scan.metadata)) {
      if (!metadata[field]) metadata[field] = value;
    }
  }
  if (/^\d+$/.test(metadata.number)) {
    const numbers = [...new Set(scans.map(scan => scan.metadata.number)
      .filter(number => /^\d+$/.test(number) && number.startsWith(metadata.number) && number.length > metadata.number.length))];
    if (numbers.length === 1) metadata.number = numbers[0];
  }
  // The dated till header may be recognized in a different OCR pass from the items.
  if (!metadata.date || !metadata.serviceDate) {
    const candidates = [...new Set(scans.flatMap(scan => [scan.metadata.date,scan.metadata.serviceDate]).filter(Boolean))];
    if(candidates.length===1 && (metadata.payment==="paid" || /\b(?:tisch|kellner|kasse)\s*[:#]/i.test(scans.map(scan=>scan.text).join("\n")))){
      metadata.date ||= candidates[0];
      metadata.serviceDate ||= candidates[0];
    }
  }
  const uniqueNumbers = [...new Set(scans.map(scan=>scan.metadata.number).filter(Boolean))];
  if(uniqueNumbers.length>1 && !uniqueNumbers.every(n=>metadata.number.startsWith(n))) metadata.number="";
  const focusedNumbers = scans.filter(scan => scan.focusedNumber && /^\d{4,12}$/.test(scan.metadata.number))
    .map(scan => scan.metadata.number);
  if (focusedNumbers.length >= 2 && new Set(focusedNumbers).size === 1) metadata.number = focusedNumbers[0];
  return {...best, metadata};
}

function invoicePdf(fields, rows, amounts, draft = false) {
  const Pdf = window.jspdf?.jsPDF;
  if (!Pdf) throw new Error("PDF-Modul konnte nicht geladen werden.");
  const pdf = new Pdf();
  pdf.setProperties({title:invoiceEmailSubject + " · " + fields.get("number").trim()});
  if (!pdf.autoTable) throw new Error("PDF-Tabellenmodul konnte nicht geladen werden.");
  const germanDate = date => date ? date.split("-").reverse().join(".") : "nicht erkannt";
  const displayMoney = cents => Number.isFinite(cents) ? money(cents) : "—";
  pdf.addImage(matteoLogo, "JPEG", 135, 14, 25, 16.6);
  pdf.setFontSize(10);
  if(draft){pdf.setFont("helvetica","bold");pdf.text("ENTWURF – NICHT VERSENDEN",15,19);pdf.setFont("helvetica","normal");}
  pdf.text([
    "Pizzeria Ristorante Matteo GmbH", "Hunsrückenstraße 21 · 40213 Düsseldorf",
    "E-Mail: rechnung@ez-buero.de", "Tel.: 0211 86930015",
    "Steuernummer: 106/5779/4456"
  ], 135, 34);
  let y = 58;
  for (const name of ["recipient", "street", "city"]) {
    const lines = pdf.splitTextToSize(fields.get(name).trim(), 110);
    pdf.text(lines, 15, y);
    y += lines.length * 4.5;
  }
  y = Math.max(y + 15, 88);
  pdf.setFont("helvetica","bold");
  const heading = pdf.splitTextToSize("Rechnung Nr.: " + fields.get("number").trim(), 180);
  pdf.text(heading, 15, y);
  pdf.setFont("helvetica","normal");
  y += heading.length * 4.5;
  const time = fields.get("time");
  pdf.text("Datum: " + germanDate(fields.get("date")) + (time ? "   Uhrzeit: " + time : ""), 25, y);
  pdf.text("Liefer- / Leistungsdatum: " + germanDate(fields.get("serviceDate")), 25, y += 4.5);

  const options = {
    theme:"plain", margin:{left:21,right:21,bottom:29},
    styles:{fontSize:9,cellPadding:.65,textColor:0},
    headStyles:{fontStyle:"bold",lineColor:80,lineWidth:{bottom:.2}},
  };
  pdf.autoTable({
    ...options, startY:y+7, rowPageBreak:"avoid",
    head:[["Bezeichnung", "Menge", "Einzelpreis €", "Gesamtpreis €"]],
    columnStyles:{1:{halign:"right"},2:{halign:"right"},3:{halign:"right"}},
    body:rows.map(row => [normalizeReceiptName(row.description), row.quantity || "—", displayMoney(Math.round(decimal(row.price) * 100)), displayMoney(row.gross)])
  });
  y = pdf.lastAutoTable.finalY + 3;
  const summaryHeight = Math.max(19, (amounts.taxes.length + 1) * 5.2);
  if (y + summaryHeight + 44 > 267) {
    pdf.addPage();
    y = 21;
  }
  pdf.autoTable({
    ...options, startY:y, tableWidth:85,
    head:[["%", "Netto", "Umsatzsteuer", "Brutto"]],
    body:amounts.taxes
  });
  pdf.setFont("helvetica","bold");
  pdf.rect(120, y, 69, 19);
  const totals = [["Summe",amounts.total],["Rabatt",amounts.rebate],["TOTAL",amounts.total - amounts.rebate]];
  totals.forEach(([label,value], index) => {
    pdf.text(label, 123, y + 5 + index * 6);
    pdf.text(displayMoney(value), 186, y + 5 + index * 6, {align:"right"});
  });
  pdf.setFont("helvetica","normal");
  y = Math.max(y + 19, pdf.lastAutoTable.finalY) + 15;
  const paymentText = fields.get("payment") === "paid"
    ? ["Bereits bezahlt.", ...(fields.get("paymentMethod") ? ["Bezahlmittel: " + fields.get("paymentMethod")] : [])]
    : fields.get("payment") === "open" ? ["Bitte überweisen Sie den Gesamtbetrag unter Angabe der Rechnungsnummer.", "Bezahlmittel: Überweisung"] : ["Zahlungsstatus nicht erkannt."];
  pdf.text(paymentText, 15, y);
  pdf.text(["Mit freundlichen Grüßen","Team Pizzeria Ristorante Matteo GmbH"], 15, y+17);
  pdf.setFontSize(8);
  for (let page = 1; page <= pdf.getNumberOfPages(); page++) {
    pdf.setPage(page);
    pdf.text([
      "Pizzeria Ristorante Matteo GmbH · Hunsrückenstraße 21 · 40213 Düsseldorf",
      "Sitz Düsseldorf · Geschäftsführer Etem Zejnelji · HRB 88084 · USt-IdNr. DE326725186",
      "Stadtsparkasse Düsseldorf · IBAN DE09 3005 0110 1009 3524 67 · BIC DUSSDEDDXXX",
      "Seite " + page + " / " + pdf.getNumberOfPages()
    ], 105, 273, {align:"center"});
  }
  return pdf.output("blob");
}

export function receiptPaperBounds(data, width, height) {
  const centerLevels = Array.from({length:19}, (_,i) =>
    data[(Math.floor(height * (i + 1) / 20) * width + Math.floor(width / 2)) * 4 + 1]);
  centerLevels.sort((a,b) => a-b);
  const centerLight = centerLevels[14];
  const minimumGreen = Math.min(122,Math.max(45,centerLight * .73));
  const colorLimit = Math.min(43,Math.max(20,centerLight * .22));
  const columnIsPaper = x => {
    let count = 0;
    for (let sample = 1; sample <= 19; sample++) {
      const index = (Math.floor(height * sample / 20) * width + x) * 4;
      const r = data[index], g = data[index + 1], b = data[index + 2];
      if (g > minimumGreen && r - b < colorLimit && Math.abs(r - g) < 27) count++;
    }
    return count >= 12;
  };
  const center = Math.floor(width / 2);
  if (!columnIsPaper(center)) return null;
  const step = Math.max(1,Math.round(width / 270));
  function findEdge(direction) {
    let edge = center, misses = 0;
    for (let x = center + direction * step; x >= 0 && x < width; x += direction * step) {
      if (columnIsPaper(x)) {
        edge = x;
        misses = 0;
      } else if (++misses === 3) break;
    }
    return edge;
  }
  const left = findEdge(-1), right = findEdge(1);
  const span = right - left + 1;
  if (span < width * .24 || span > width * .91 || height < span * 1.4) return null;
  return [left, right + 1];
}

export function normalizeReceiptLighting(data, width, height) {
  const size = Math.max(32, Math.round(Math.min(width, height) / 8));
  const columns = Math.ceil(width / size), rows = Math.ceil(height / size);
  const background = new Uint8Array(columns * rows);
  const gray = new Uint8Array(width * height);
  for (let i = 0, j = 0; i < gray.length; i++, j += 4) {
    gray[i] = Math.round(.299 * data[j] + .587 * data[j + 1] + .114 * data[j + 2]);
  }
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      const histogram = new Uint16Array(256);
      let count = 0;
      for (let y = row * size; y < Math.min(height,(row + 1) * size); y += 3) {
        for (let x = col * size; x < Math.min(width,(col + 1) * size); x += 3) {
          histogram[gray[y * width + x]]++;
          count++;
        }
      }
      let level = 255, remaining = Math.ceil(count * .18);
      while (level > 0 && (remaining -= histogram[level]) > 0) level--;
      background[row * columns + col] = level;
    }
  }
  for (let y = 0; y < height; y++) {
    const gy = Math.max(0, Math.min(rows - 1, y / size - .5));
    const top = Math.floor(gy), bottom = Math.min(rows - 1, top + 1);
    const fy = gy - top;
    for (let x = 0; x < width; x++) {
      const gx = Math.max(0, Math.min(columns - 1, x / size - .5));
      const left = Math.floor(gx), right = Math.min(columns - 1, left + 1);
      const fx = gx - left;
      const upper = background[top * columns + left] * (1-fx) + background[top * columns + right] * fx;
      const lower = background[bottom * columns + left] * (1-fx) + background[bottom * columns + right] * fx;
      const i = y * width + x;
      const paper = upper * (1-fy) + lower * fy;
      const value = 255 - Math.max(0, paper - gray[i] - 4) * 2.6;
      data[i * 4] = data[i * 4 + 1] = data[i * 4 + 2] = value;
    }
  }
}

function enhanceReceiptPhoto(canvas) {
  if (!canvas?.getContext) return canvas;
  const output = document.createElement("canvas");
  output.width = canvas.width;
  output.height = canvas.height;
  const context = output.getContext("2d", {willReadFrequently:true});
  context.drawImage(canvas,0,0);
  const pixels = context.getImageData(0,0,output.width,output.height);
  normalizeReceiptLighting(pixels.data,output.width,output.height);
  context.putImageData(pixels,0,0);
  return output;
}

function prepareReceiptPhoto(canvas, threshold = 174) {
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
    pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = threshold ? (gray < threshold ? 0 : 255) : gray;
  }
  target.putImageData(pixels, 0, 0);
  return output;
}

export function receiptPerspective(corners) {
  const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]] = corners;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const determinant = dx1 * dy2 - dx2 * dy1;
  if (Math.abs(determinant) < 1e-8) throw new Error("Ungültige Ecken");
  const g = (dx3 * dy2 - dx2 * dy3) / determinant;
  const h = (dx1 * dy3 - dx3 * dy1) / determinant;
  return {a:x1 - x0 + g*x1,b:x3 - x0 + h*x3,c:x0,d:y1 - y0 + g*y1,e:y3 - y0 + h*y3,f:y0,g,h};
}

function straightenReceipt(image, corners) {
  const ratio = Math.min(1, 2000 / image.naturalWidth, 3000 / image.naturalHeight);
  const input = document.createElement("canvas");
  input.width = Math.max(1, Math.round(image.naturalWidth * ratio));
  input.height = Math.max(1, Math.round(image.naturalHeight * ratio));
  const source = input.getContext("2d", {willReadFrequently:true});
  source.drawImage(image, 0, 0, input.width, input.height);
  const sourcePixels = source.getImageData(0, 0, input.width, input.height).data;
  const points = corners.map(([x,y]) => [x * (input.width - 1), y * (input.height - 1)]);
  const distance = (a,b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const output = document.createElement("canvas");
  output.width = Math.max(2, Math.round(Math.max(distance(points[0],points[1]),distance(points[3],points[2]))));
  output.height = Math.max(2, Math.round(Math.max(distance(points[0],points[3]),distance(points[1],points[2]))));
  const target = output.getContext("2d");
  const result = target.createImageData(output.width, output.height);
  const {a,b,c,d,e,f,g,h} = receiptPerspective(points);
  for (let y = 0; y < output.height; y++) {
    const v = y / (output.height - 1);
    for (let x = 0; x < output.width; x++) {
      const u = x / (output.width - 1);
      const w = g*u + h*v + 1;
      const sx = Math.min(input.width - 1, Math.max(0,(a*u + b*v + c) / w));
      const sy = Math.min(input.height - 1, Math.max(0,(d*u + e*v + f) / w));
      const ix = Math.floor(sx), iy = Math.floor(sy);
      const right = Math.min(ix + 1,input.width - 1), bottom = Math.min(iy + 1,input.height - 1);
      const fx = sx - ix, fy = sy - iy;
      const dest = (y * output.width + x) * 4;
      for (let channel = 0; channel < 3; channel++) {
        const topValue = sourcePixels[(iy * input.width + ix) * 4 + channel] * (1-fx) + sourcePixels[(iy * input.width + right) * 4 + channel] * fx;
        const bottomValue = sourcePixels[(bottom * input.width + ix) * 4 + channel] * (1-fx) + sourcePixels[(bottom * input.width + right) * 4 + channel] * fx;
        result.data[dest + channel] = topValue * (1-fy) + bottomValue * fy;
      }
      result.data[dest + 3] = 255;
    }
  }
  target.putImageData(result, 0, 0);
  return new Promise(resolve => output.toBlob(resolve, "image/png"));
}

export function receiptCameraRegion(video, frame, width, height) {
  if (!video.width || !video.height || !width || !height) return null;
  // Match the centered object-fit: cover used by the portrait preview.
  const scale = Math.max(video.width / width, video.height / height);
  const x = video.left + (video.width - width * scale) / 2;
  const y = video.top + (video.height - height * scale) / 2;
  const left = Math.max(0, Math.floor((frame.left - x) / scale));
  const top = Math.max(0, Math.floor((frame.top - y) / scale));
  const right = Math.min(width, Math.ceil((frame.right - x) / scale));
  const bottom = Math.min(height, Math.ceil((frame.bottom - y) / scale));
  return right > left && bottom > top ? [left, top, right - left, bottom - top] : null;
}

export function setupInvoice({canUse, preparePhoto}) {
  const byId = id => document.getElementById(id);
  const form = byId("invoiceForm");
  const rowsNode = byId("invoiceRows");
  const photo = byId("invoicePhoto");
  const startScan = byId("invoiceStartScan");
  const openCrop = byId("invoiceOpenCrop");
  const pickPhoto = byId("invoicePickPhoto");
  pickPhoto.onclick = () => { if (canUse() && !photo.disabled) photo.click(); };
  const metadataEdit = byId("invoiceMetadataEdit");
  const rowEdit = byId("invoiceRowEdit");
  const correction = byId("invoiceCorrection");
  const reference = byId("invoiceReference");
  const actionRow = byId("invoiceActions");
  const receiptPanel = document.createElement("section");
  receiptPanel.hidden = true;
  receiptPanel.innerHTML = '<h3>Bon-Vorschau</h3><img alt="Originalbon" style="display:block;width:100%;height:auto;max-width:650px;margin:auto"><div class="row"><button type="button" class="btn" disabled>Bon als PDF öffnen</button><button type="button" class="ghost" disabled>Bon-PDF teilen</button></div><p role="status"></p>';
  form.querySelector("#invoiceStatus").after(receiptPanel);
  const receiptImg = receiptPanel.querySelector("img");
  const [receiptOpen,receiptShare] = receiptPanel.querySelectorAll("button");
  receiptOpen.textContent = "Originalfoto als PDF (optional)";
  receiptShare.textContent = "Originalfoto teilen";
  const originalOptions = document.createElement("details");
  originalOptions.innerHTML = "<summary>Originalfoto exportieren (keine Rechnung)</summary>";
  receiptOpen.parentElement.before(originalOptions);
  originalOptions.append(receiptOpen.parentElement);
  const receiptStatus = receiptPanel.querySelector("p");
  let receiptUrl, receiptFile;
  function resetReceipt() {
    if(receiptUrl) URL.revokeObjectURL(receiptUrl);
    receiptUrl = receiptFile = null;
    receiptOpen.disabled = receiptShare.disabled = true;
    receiptImg.onload = receiptImg.onerror = null;
    receiptImg.removeAttribute("src");
    receiptPanel.hidden = true;
  }
  function showReceipt(url) {
    resetReceipt();
    receiptPanel.hidden = false;
    receiptStatus.textContent = "Foto wird geöffnet …";
    receiptImg.onload = () => {
      if(receiptImg.getAttribute("src") !== url) return;
      receiptOpen.disabled = receiptShare.disabled = false;
      receiptStatus.textContent = "Originalbon sichtbar. Die richtige Rechnung wird nach der Texterkennung erstellt.";
    };
    receiptImg.onerror = () => {receiptStatus.textContent = "Foto nicht lesbar. Bitte JPEG oder PNG auswählen.";};
    receiptImg.src = url;
  }
  function makeReceiptPdf() {
    if(!canUse() || !receiptImg.naturalWidth || receiptPanel.hidden) return null;
    if(receiptFile) return receiptFile;
    const Pdf = window.jspdf?.jsPDF;
    if(!Pdf) throw new Error("PDF-Bibliothek nicht verfügbar.");
    const canvas = document.createElement("canvas");
    const scale = Math.min(1,1800/receiptImg.naturalWidth,4800/receiptImg.naturalHeight);
    canvas.width = Math.max(1,Math.round(receiptImg.naturalWidth*scale));
    canvas.height = Math.max(1,Math.round(receiptImg.naturalHeight*scale));
    const ctx = canvas.getContext("2d");
    ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(receiptImg,0,0,canvas.width,canvas.height);
    const w=80,h=w*canvas.height/canvas.width;
    const pdf = new Pdf({orientation:"portrait",unit:"mm",format:[90,Math.max(100,h+10)],compress:true});
    pdf.addImage(canvas.toDataURL("image/jpeg",.94),"JPEG",5,5,w,h);
    receiptFile=new File([pdf.output("blob")],"Originalbon - Pizzeria Ristorante Matteo GmbH.pdf",{type:"application/pdf"});
    receiptUrl=URL.createObjectURL(receiptFile);
    return receiptFile;
  }
  receiptOpen.onclick=()=>{try{if(makeReceiptPdf())window.open(receiptUrl,"_blank","noopener");}catch(e){receiptStatus.textContent=e.message;}};
  receiptShare.onclick=async()=>{try{
    const f=makeReceiptPdf();if(!f)return;
    if(navigator.share && navigator.canShare?.({files:[f]})){await navigator.share({files:[f],title:"Originalbon - Pizzeria Ristorante Matteo GmbH"});return;}
    const a=document.createElement("a");a.href=receiptUrl;a.download=f.name;document.body.append(a);a.click();a.remove();
  }catch(e){if(e.name!=="AbortError")receiptStatus.textContent=e.message;}};
  const retryScan = document.createElement("button");
  retryScan.type = "button";
  retryScan.className = "btn";
  retryScan.textContent = "Bon erneut automatisch lesen";
  receiptPanel.append(retryScan);
  retryScan.onclick = () => { if(canUse() && originalPhoto && !photo.disabled) void scanInvoice(originalPhoto); };
  const metadataFields = ["number", "date", "time", "taxNumber", "serviceDate"];
  const recipientFields = ["recipient", "street", "city"];
  let scannedTillReceipt = false;
  let sourceTaxes = [];
  const status = byId("invoiceStatus");
  const versionLabel=document.createElement("small");versionLabel.textContent="Scanner v38 – OCR + QR";status.before(versionLabel);
  const missingMetadata = byId("invoiceMissingMetadata");
  const metadataHomes = [...form.querySelectorAll("[data-invoice-metadata-home]")]
    .map(home => ({home, label:home.firstElementChild, input:form.elements[home.dataset.invoiceMetadataHome]}));
  function resetMetadataFields() {
    for (const {home,label} of metadataHomes) home.append(label);
    missingMetadata.hidden = true;
  }
  const missingTaxPanel = byId("invoiceMissingTax");
  const bulkTax = byId("invoiceBulkTax");
  const applyTax = byId("invoiceApplyTax");
  const missingTaxFields = () => [...rowsNode.querySelectorAll('select[name="tax"]')].filter(input => !input.value);
  bulkTax.addEventListener("change", () => { applyTax.disabled = !bulkTax.value; });
  applyTax.onclick = () => {
    if (!canUse() || photo.disabled || !["0","7","19"].includes(bulkTax.value)) return;
    missingTaxFields().forEach(input => { input.value = bulkTax.value; });
    bulkTax.value = "";
    applyTax.disabled = true;
    refresh();
  };
  const actions = ["invoicePreview", "invoiceDownload", "invoiceShare"].map(byId);
  const draftButton = document.createElement("button");
  draftButton.type = "button";
  draftButton.className = "btn";
  draftButton.textContent = "Rechnungsvorschau als PDF";
  draftButton.hidden = true;
  receiptPanel.prepend(draftButton);
  let draftUrl;
  draftButton.onclick = () => {
    if (!canUse() || !photoUrl) return;
    if (file && pdfUrl) { window.open(pdfUrl,"_blank","noopener"); return; }
    try {
      const f = new FormData(form);
      const recognized = getRows().filter(row=>row.description);
      for(const row of recognized){
        const q=decimal(row.quantity), p=decimal(row.price);
        row.gross=q>0 && Number.isFinite(p)?Math.round(q*p*100):NaN;
      }
      let amounts;
      try{amounts=invoiceAmounts(recognized,f.get("discount"),sourceTaxes);}
      catch{
        amounts={total:NaN,rebate:NaN,taxes:sourceTaxes.map(t=>[t.rate+" %",money(t.net),money(t.vat),money(t.gross)])};
      }
      if(!f.get("number"))f.set("number","nicht erkannt");
      if(!f.get("recipient"))f.set("recipient","Empfänger fehlt");
      if(draftUrl) URL.revokeObjectURL(draftUrl);
      draftUrl=URL.createObjectURL(invoicePdf(f,recognized,amounts,true));
      window.open(draftUrl,"_blank","noopener");
    } catch(e){status.textContent=e.message;}
  };
  actions[0].textContent = "Rechnung als PDF öffnen";
  actions[1].textContent = "Rechnung herunterladen";
  actions[2].textContent = "Rechnung per E-Mail teilen";
  let file, pdfUrl, photoUrl, cropUrl, originalPhoto, session = 0, loadingOcr, buildTimer;
  const getRows = () => [...rowsNode.children].map(node => Object.fromEntries(
    [...node.querySelectorAll("input,select")].map(input => [input.name, input.value.trim()])
  ));
  function refresh() {
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    file = pdfUrl = null;
    actions.forEach(button => button.disabled = true);
    actionRow.hidden = true;
    missingTaxPanel.hidden = true;
    clearTimeout(buildTimer);
    draftButton.hidden = !photoUrl;
    draftButton.disabled = photo.disabled || Boolean(cropUrl);
    if (photo.disabled || cropUrl || !photoUrl) return;
    correction.hidden = false;
    correction.open = false;
    missingTaxPanel.hidden = !missingTaxFields().length || !getRows().some(row => row.description);

    const invalid = [...form.elements].find(input =>
      input.willValidate && !input.validity.valid && !recipientFields.includes(input.name));
    for (const {label,input} of metadataHomes) {
      if (label.parentElement !== metadataHomes.find(item=>item.label===label).home) metadataHomes.find(item=>item.label===label).home.append(label);
    }
    missingMetadata.hidden = !missingMetadata.childElementCount;
    if (invalid) {
      if (missingMetadata.contains(invalid)) {
        const label = invalid.labels[0].firstChild.textContent.trim();
        status.textContent = "Bitte vom Originalbon übernehmen: " + label + ".";
        return;
      }
      correction.hidden = false;
      status.textContent = "Bon nicht vollständig erkannt. Bitte erneut automatisch lesen oder Scan korrigieren.";
      const label = invalid.labels?.[0]?.firstChild?.textContent?.trim() || "Bon";
      const index = [...rowsNode.children].indexOf(invalid.closest(".invoiceLine"));
      const description = index < 0 ? "" : rowsNode.children[index].querySelector('[name="description"]').value.trim();
      status.textContent = "Bon nicht vollständig erkannt. Bitte erneut automatisch lesen. Fehlende Angabe: " + label + (index < 0 ? "." :
        " bei Position " + (index + 1) + (description ? " (" + description + ")" : "") + ".");
      correction.open = true;
      (index < 0 && !rowEdit.contains(invalid) ? metadataEdit : rowEdit).open = true;
      return;
    }
    if (recipientFields.some(name => !form.elements[name].value.trim())) {
      status.textContent = "Bon Nr. " + form.elements.number.value + " gelesen. Bitte den Rechnungsempfänger eingeben.";
      return;
    }
    buildTimer = setTimeout(buildPdf, 250);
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
  const cameraDialog = byId("invoiceCameraDialog");
  const cameraVideo = byId("invoiceCameraVideo");
  const cameraFrame = byId("invoiceCameraFrame");
  const cameraStatus = byId("invoiceCameraStatus");
  const cameraCapture = byId("invoiceCameraCapture");
  let cameraStream, cameraTimer, cameraSession = 0;

  function stopCamera(close = true) {
    cameraSession++;
    clearTimeout(cameraTimer);
    cameraStream?.getTracks().forEach(track => track.stop());
    cameraStream = null;
    cameraVideo.srcObject = null;
    cameraVideo.onloadeddata = cameraVideo.onplaying = null;
    cameraCapture.disabled = true;
    if (close && cameraDialog.open) cameraDialog.close();
  }
  cameraDialog.addEventListener("close", () => {
    if (!cameraDialog.open) stopCamera();
  });
  byId("invoiceCameraCancel").onclick = () => stopCamera();
  byId("invoiceCameraPickPhoto").onclick = () => {
    stopCamera();
    if (canUse() && !photo.disabled) photo.click();
  };
  function cameraUnavailable(current, message) {
    if (current !== cameraSession) return;
    stopCamera(false);
    cameraStatus.textContent = message;
  }
  startScan.onclick = async () => {
    if (!canUse() || photo.disabled || cameraDialog.open) return;
    if (!navigator.mediaDevices?.getUserMedia) {
      status.textContent = "Die Kamera ist hier nicht verfügbar. Bitte „Foto auswählen“ verwenden.";
      return;
    }
    const current = ++cameraSession;
    clearTimeout(buildTimer);
    cameraCapture.disabled = true;
    cameraStatus.textContent = "Kamera wird geöffnet …";
    cameraDialog.showModal();
    cameraTimer = setTimeout(() => cameraUnavailable(current,
      "Keine Kameravorschau. Prüfe, ob die Kamera im Browser pausiert ist, oder wähle ein Foto aus."), 8000);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio:false, video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:2560}}
      });
      if (current !== cameraSession || !cameraDialog.open || !canUse()) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      cameraStream = stream;
      const showPreview = () => {
        if (current === cameraSession && cameraVideo.videoWidth && cameraVideo.readyState >= 2
          && !stream.getVideoTracks().some(track => track.muted)) {
          clearTimeout(cameraTimer);
          cameraCapture.disabled = false;
          cameraStatus.textContent = "";
        }
      };
      cameraVideo.onloadeddata = cameraVideo.onplaying = showPreview;
      for (const track of stream.getVideoTracks()) track.addEventListener("unmute", showPreview, {once:true});
      cameraVideo.srcObject = stream;
      await cameraVideo.play();
      showPreview();
    } catch {
      cameraUnavailable(current,
        "Kamera konnte nicht geöffnet werden. Bitte Kamerazugriff erlauben oder „Foto auswählen“ verwenden.");
    }
  };

  function captureRegion(source, left, top, width, height) {
    const scale = Math.min(1, 2200 / width, 3200 / height);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    canvas.getContext("2d").drawImage(source, left, top, width, height, 0, 0, canvas.width, canvas.height);
    return new Promise(resolve => canvas.toBlob(resolve, "image/png"));
  }
  cameraCapture.onclick = async () => {
    if (!canUse() || !cameraStream || cameraCapture.disabled) return;
    const video = cameraVideo.getBoundingClientRect();
    const frame = cameraFrame.getBoundingClientRect();
    const {videoWidth, videoHeight} = cameraVideo;
    const region = receiptCameraRegion(video, frame, videoWidth, videoHeight);
    if (!region) return;
    const current = cameraSession;
    cameraCapture.disabled = true;
    try {
      const [whole, cropped] = await Promise.all([
        captureRegion(cameraVideo, 0, 0, videoWidth, videoHeight),
        captureRegion(cameraVideo, ...region)
      ]);
      if (current !== cameraSession || !canUse()) return;
      if (!whole || !cropped) throw new Error();
      stopCamera();
      originalPhoto = whole;
      await scanInvoice(whole, cropped);
    } catch {
      if (current === cameraSession) {
        cameraStatus.textContent = "Aufnahme fehlgeschlagen. Bitte erneut versuchen.";
        cameraCapture.disabled = false;
      }
    }
  };

  const cropDialog = byId("invoiceCropDialog");
  const cropImage = byId("invoiceCropImage");
  const cropFrame = byId("invoiceCropFrame");
  const cropApply = byId("invoiceCropApply");
  const cropStatus = byId("invoiceCropStatus");
  const handles = new Map([...cropFrame.querySelectorAll("button")].map(handle => [handle.dataset.corner,handle]));
  const cornerOrder = ["tl","tr","br","bl"];
  const initialCrop = () => [[.06,.04],[.94,.04],[.94,.96],[.06,.96]];
  let crop = initialCrop();

  function drawCrop() {
    byId("invoiceCropOutline").setAttribute("points",crop.map(([x,y]) => (x*100) + "," + (y*100)).join(" "));
    for (const [index,corner] of cornerOrder.entries()) {
      handles.get(corner).style.left = crop[index][0] * 100 + "%";
      handles.get(corner).style.top = crop[index][1] * 100 + "%";
    }
  }
  function moveCorner(index, x, y) {
    const next = crop.slice();
    next[index] = [Math.min(.995,Math.max(.005,x)),Math.min(.995,Math.max(.005,y))];
    const convex = next.every(([ax,ay], i) => {
      const [bx,by] = next[(i + 1) % 4], [cx,cy] = next[(i + 2) % 4];
      return (bx-ax)*(cy-by) - (by-ay)*(cx-bx) > .002;
    });
    if (!convex) return;
    crop = next;
    drawCrop();
  }
  for (const [index,corner] of cornerOrder.entries()) {
    const handle = handles.get(corner);
    handle.addEventListener("pointerdown", event => handle.setPointerCapture(event.pointerId));
    handle.addEventListener("pointermove", event => {
      if (!handle.hasPointerCapture(event.pointerId)) return;
      const rect = cropImage.getBoundingClientRect();
      if (rect.width && rect.height) moveCorner(index, (event.clientX - rect.left) / rect.width,
        (event.clientY - rect.top) / rect.height);
    });
    handle.addEventListener("keydown", event => {
      const offset = {ArrowLeft:[-.01,0],ArrowRight:[.01,0],ArrowUp:[0,-.01],ArrowDown:[0,.01]}[event.key];
      if (!offset) return;
      event.preventDefault();
      moveCorner(index, crop[index][0] + offset[0], crop[index][1] + offset[1]);
    });
  }
  function clearCrop() {
    if (cropUrl) URL.revokeObjectURL(cropUrl);
    cropUrl = null;
    cropImage.onload = cropImage.onerror = null;
    cropImage.removeAttribute("src");
    if (cropDialog.open) cropDialog.close();
  }
  cropDialog.addEventListener("close", () => {
    if (!cropDialog.open && cropUrl) {
      clearCrop();
      refresh();
    }
  });
  byId("invoiceCropCancel").onclick = () => cropDialog.close();
  photo.addEventListener("change", () => {
    const image = photo.files[0];
    photo.value = "";
    if (!canUse() || !image || photo.disabled) return;
    originalPhoto = image;
    void scanInvoice(image);
  });
  openCrop.onclick = () => {
    if (!canUse() || !originalPhoto || photo.disabled) return;
    clearTimeout(buildTimer);
    clearCrop();
    crop = initialCrop();
    const selectedUrl = cropUrl = URL.createObjectURL(originalPhoto);
    cropApply.disabled = true;
    cropStatus.textContent = "";
    cropImage.onload = () => {
      if (cropUrl === selectedUrl && cropImage.naturalWidth) cropApply.disabled = false;
    };
    cropImage.onerror = () => {
      if (cropUrl === selectedUrl) cropStatus.textContent = "Das Foto konnte nicht geöffnet werden.";
    };
    drawCrop();
    cropDialog.showModal();
    cropImage.src = selectedUrl;
  };
  cropApply.onclick = async () => {
    if (!cropUrl || !canUse() || cropApply.disabled) return;
    const selectedUrl = cropUrl;
    cropApply.disabled = true;
    try {
      const image = await straightenReceipt(cropImage, crop);
      if (cropUrl !== selectedUrl || !cropDialog.open || !canUse()) return;
      if (!image) throw new Error();
      clearCrop();
      await scanInvoice(image);
    } catch {
      if (cropUrl === selectedUrl) {
        cropStatus.textContent = "Der Ausschnitt konnte nicht gelesen werden.";
        cropApply.disabled = false;
      }
    }
  };

  async function scanInvoice(image, alternatePhoto = originalPhoto !== image ? originalPhoto : null) {
    const scan = ++session;
    resetMetadataFields();
    photo.disabled = startScan.disabled = pickPhoto.disabled = openCrop.disabled = true;
    openCrop.hidden = false;
    rowsNode.replaceChildren();
    addRow();
    scannedTillReceipt = false;
    sourceTaxes = [];
    form.elements.printedTotal.value = "";
    form.elements.payment.value = "";
    form.elements.paymentMethod.value = "";
    for (const name of metadataFields) form.elements[name].value = "";
    metadataEdit.open = false;
    rowEdit.open = false;
    correction.open = false;
    correction.hidden = true;
    refresh();
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    photoUrl = URL.createObjectURL(image);
    byId("invoiceImage").src = photoUrl;
    showReceipt(photoUrl);
    byId("invoiceText").textContent = "";
    reference.hidden = false;
    reference.open = false;
    status.textContent = "Foto wird auf diesem Gerät gelesen …";
    let worker, timer, scanError;
    let finished = false;
    const scans = [];
    const active = () => !finished && scan === session && canUse();
    const collect = async () => {
      await loadOcr();
      if (!active()) return;
      status.textContent = "Deutsche Texterkennung wird gestartet …";
      const created = await window.Tesseract.createWorker("deu", 1, {logger:m=>{if(active() && m.status === "recognizing text") status.textContent = "Bon wird gelesen … "+Math.round(m.progress*100)+" %";}});
      if (!active()) {
        void created.terminate().catch(() => {});
        return;
      }
      worker = created;
      status.textContent = "Bon wird gelesen …";
      // Receipt-specific image preparation: preserve faint header and small type.
      const source = alternatePhoto || image;
      const imageUrl = URL.createObjectURL(source);
      let prepared;
      try {
        const bitmap = new Image();
        bitmap.src = imageUrl;
        await bitmap.decode();
        const scale = Math.min(1,2400/bitmap.naturalWidth,4800/bitmap.naturalHeight);
        prepared = document.createElement("canvas");
        prepared.width = Math.max(1,Math.round(bitmap.naturalWidth*scale));
        prepared.height = Math.max(1,Math.round(bitmap.naturalHeight*scale));
        prepared.getContext("2d").drawImage(bitmap,0,0,prepared.width,prepared.height);
      } finally { URL.revokeObjectURL(imageUrl); }
      if (!active()) return;
      const paper = prepareReceiptPhoto(prepared,0);
      const enhanced = enhanceReceiptPhoto(paper || prepared);
      await worker.setParameters({tessedit_pageseg_mode:"6"});
      // Decode locally. Fiscal transaction IDs are NOT invoice numbers.
      let qrText="";
      try {qrText=await readLocalReceiptQr(paper || prepared);} catch {}
      if(!active()) return;
      if(qrText && /(?:rechnung|beleg)\s*(?:nr\.?|nummer)\s*[:=]/i.test(qrText)){
        const qrMeta=parseInvoiceMetadata(qrText);
        if(qrMeta.number) scans.push({...evaluateInvoiceScan(""),metadata:{number:qrMeta.number},score:-1});
      }
      const mainScan=await readInvoiceScan(worker, enhanced);
      scans.push(mainScan);
      if (mainScan.tableBox && (mainScan.metadata.number || "").length < 4 && active()) {
        const box = mainScan.tableBox;
        const src = paper || prepared;
        const height = Math.max(8, box.y1 - box.y0);
        // The invoice number is printed on the line immediately above Tisch.
        for (const [above, below] of [[1.45,.12],[2.25,.04]]) {
          if (!active()) break;
          const top = Math.max(0, Math.floor(box.y0 - height * above));
          const bottom = Math.min(src.height, Math.ceil(box.y0 + height * below));
          if (bottom <= top) continue;
          const line = document.createElement("canvas");
          const scale = Math.min(5, 2450 / src.width);
          const padding = 18;
          const textWidth = Math.round(src.width * scale);
          const textHeight = Math.round((bottom - top) * scale);
          line.width = textWidth + padding * 2;
          line.height = textHeight + padding * 2;
          const context = line.getContext("2d");
          context.fillStyle = "#fff";
          context.fillRect(0, 0, line.width, line.height);
          context.drawImage(src, 0, top, src.width, bottom - top, padding, padding, textWidth, textHeight);
          await worker.setParameters({tessedit_pageseg_mode:"7"});
          const read = await readInvoiceScan(worker, line);
          scans.push({...read, focusedNumber:true, score:-1, parsed:{...read.parsed, rows:[]}});
        }
      }
      const headerFields = chooseInvoiceScan(scans).metadata;
      if((!headerFields.date || !headerFields.number) && active()){
        // Scan the date band separately, enlarged, without table or QR noise.
        const src = paper || prepared;
        const band = document.createElement("canvas");
        const top = Math.floor(src.height*.12), height = Math.ceil(src.height*.29);
        band.width = Math.min(2400,src.width*2);
        band.height = Math.round(height*band.width/src.width);
        band.getContext("2d").drawImage(src,0,top,src.width,height,0,0,band.width,band.height);
        await worker.setParameters({tessedit_pageseg_mode:"11"});
        const result = await readInvoiceScan(worker,enhanceReceiptPhoto(band));
        scans.push({...result,score:-1,parsed:{...result.parsed,rows:[]}});
      }
      if (!chooseInvoiceScan(scans).metadata.number && active()){
        // Scan overlapping narrow header bands at high resolution, both grayscale and enhanced.
        const src = paper || prepared;
        for(const [topRatio,bottomRatio] of [[.10,.32],[.18,.40],[.04,.46]]){
          if(!active() || chooseInvoiceScan(scans).metadata.number) break;
          const top=Math.floor(src.height*topRatio), h=Math.ceil(src.height*(bottomRatio-topRatio));
          const band=document.createElement("canvas");
          band.width=Math.min(2600,src.width*3);band.height=Math.round(h*band.width/src.width);
          band.getContext("2d").drawImage(src,0,top,src.width,h,0,0,band.width,band.height);
          await worker.setParameters({tessedit_pageseg_mode:"6"});
          const result=await readInvoiceScan(worker,band);
          scans.push({...result,score:-1,parsed:{...result.parsed,rows:[]}});
        }
      }
      if ((!headerFields.number || !headerFields.date || !headerFields.serviceDate) && enhanced?.width && enhanced?.height
        && active()) {
        status.textContent = "Rechnungsnummer und Datum werden geprüft …";
        await worker.setParameters({tessedit_pageseg_mode:"11"});
        const header = await readInvoiceScan(worker, enhanced, {rectangle:{
          left:0, top:0, width:enhanced.width, height:Math.ceil(enhanced.height * .40)
        }});
        scans.push({...header, score:-1, parsed:{...header.parsed, rows:[]}});
        if(active() && (!header.metadata.number || !header.metadata.date)){
          await worker.setParameters({tessedit_pageseg_mode:"6"});
          const rawHeader = await readInvoiceScan(worker, paper || prepared, {rectangle:{
            left:0,top:0,width:(paper || prepared).width,height:Math.ceil((paper || prepared).height*.40)
          }});
          scans.push({...rawHeader,score:-1,parsed:{...rawHeader.parsed,rows:[]}});
        }
      }
      const closingBottom = mainScan.closingBottom;
      const textHeight = Math.ceil(closingBottom + (enhanced?.height || 0) * .012);
      const trimClosing = textHeight > enhanced?.height * .45 && textHeight < enhanced.height * .95;
      const alternatives = trimClosing ? ["text","page"] : paper ? ["paper","page"] : ["page"];
      for (const mode of alternatives) {
        const best = chooseInvoiceScan(scans);
        if (best.balanced && best.metadata.number && best.metadata.date && best.metadata.serviceDate && best.metadata.payment) break;
        if (!active()) return;
        status.textContent = "Scan wird überprüft …";
        await worker.setParameters({tessedit_pageseg_mode:mode === "page" ? "3" : "6"});
        scans.push(mode === "text"
          ? await readInvoiceScan(worker, enhanced, {rectangle:{left:0,top:0,width:enhanced.width,height:textHeight}})
          : await readInvoiceScan(worker, mode === "page" ? prepared : paper));
      }
      const needsRetry = candidate => !candidate.balanced || !candidate.metadata.number
        || !candidate.metadata.date || !candidate.metadata.serviceDate || !candidate.metadata.payment;
      let footerImage = enhanced;
      if (needsRetry(chooseInvoiceScan(scans)) && alternatePhoto
        && active()) {
        status.textContent = "Zweiter Bildausschnitt wird gelesen …";
        try {
          const whole = await preparePhoto(image);
          if (!active()) return;
          const wholePaper = prepareReceiptPhoto(whole, 0);
          const wholeImage = enhanceReceiptPhoto(wholePaper || whole);
          await worker.setParameters({tessedit_pageseg_mode:wholePaper ? "6" : "3"});
          scans.push(await readInvoiceScan(worker, wholeImage));
          footerImage = wholeImage;
        } catch {
          // Keep the frame scan when the backup image cannot be processed.
        }
      }
      const current = chooseInvoiceScan(scans);
      if (current.parsed.rows.some(row => !row.tax) && footerImage?.width && footerImage?.height
        && active()) {
        status.textContent = "Mehrwertsteuer wird geprüft …";
        const top = Math.floor(footerImage.height * .45);
        await worker.setParameters({tessedit_pageseg_mode:"6"});
        const footer = await readInvoiceScan(worker, footerImage, {rectangle:{
          left:0, top, width:footerImage.width, height:footerImage.height - top
        }});
        scans.push({...footer, score:-1, parsed:{...footer.parsed, rows:[]}});
      }
    };
    try {
      await Promise.race([
        collect(),
        new Promise(resolve => { timer = setTimeout(()=>{scanError = new Error("Zeitlimit erreicht");resolve();}, 150000); })
      ]).catch(error => {scanError = error;});
      finished = true;
      if (!scans.length) throw new Error("Kein Scanergebnis");
      if (scan !== session || !canUse()) return;
      const {text, parsed, metadata} = chooseInvoiceScan(scans);
      byId("invoiceText").textContent = text;
      sourceTaxes = parsed.sourceTaxes;
      form.elements.printedTotal.value = parsed.printedTotal || (sourceTaxes.length
        ? (sourceTaxes.reduce((sum,tax) => sum + tax.gross, 0) / 100).toFixed(2).replace(".", ",") : "");
      for (const [name,value] of Object.entries(metadata)) form.elements[name].value = value;
      // Seller tax number is fixed company master data, not a variable OCR value.
      form.elements.taxNumber.value = "106/5779/4456";
      scannedTillReceipt = metadata.payment === "paid" && Boolean(metadata.time);
      rowsNode.replaceChildren();
      parsed.rows.forEach(addRow);
      if (!parsed.rows.length) addRow();
      form.elements.discount.value = parsed.discount || "0,00";
    } catch {
      if (scan === session) correction.hidden = false;
    } finally {
      finished = true;
      clearTimeout(timer);
      if (scan === session) {
        photo.disabled = startScan.disabled = pickPhoto.disabled = openCrop.disabled = false;
        photo.value = "";
        refresh();
        if (!scans.length) status.textContent = "Texterkennung fehlgeschlagen: "+(scanError?.message || "Kein Text erkannt")+". Bitte Bon vollständig und ohne Reflexion fotografieren.";
      }
      if (worker) void worker.terminate().catch(() => {});
    }
  }
  byId("invoiceAdd").onclick = () => {
    addRow().querySelector("input").focus();
    refresh();
  };
  form.addEventListener("input", event => {
    if (event.target !== photo && event.target !== bulkTax) refresh();
  });
  function buildPdf() {
    clearTimeout(buildTimer);
    if (!canUse() || photo.disabled || !photoUrl) return;
    try {
      const fields = new FormData(form);
      for (const key of ["number","recipient","street","city"]) {
        if (!fields.get(key).trim()) throw new Error("Bitte Rechnungsnummer und Empfänger vollständig eingeben.");
      }
      const rows = getRows();
      if (rows.some(row => !row.description)) throw new Error("Bitte jede Position beschreiben.");
      const amounts = invoiceAmounts(rows, fields.get("discount"), sourceTaxes);
      const printed = fields.get("printedTotal").trim();
      if (scannedTillReceipt && !printed) {
        throw new Error("Bitte den Gesamtbetrag vom Originalbon bestätigen.");
      }
      if (printed && Math.round(decimal(printed) * 100) !== amounts.total - amounts.rebate) {
        throw new Error("Die Summe der Positionen stimmt nicht mit dem Bon überein. Bitte Positionen, Rabatt und Bon-Gesamtbetrag vergleichen.");
      }
      const blob = invoicePdf(fields, rows, amounts);
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
      const number = fields.get("number").trim().replace(/[^a-zA-Z0-9._-]+/g, "-");
      file = new File([blob], "Rechnung " + number + " - Pizzeria Ristorante Matteo GmbH.pdf", {type:"application/pdf"});
      pdfUrl = URL.createObjectURL(file);
      actions.forEach(button => button.disabled = false);
      actionRow.hidden = false;
      correction.hidden = true;
      correction.open = false;
      status.textContent = "Rechnung für Bon Nr. " + fields.get("number").trim() + " fertig. Bitte PDF vor Versand prüfen.";
    } catch (error) {
      correction.hidden = false;
      status.textContent = error.message;
    }
  }
  form.addEventListener("submit", event => {
    event.preventDefault();
    buildPdf();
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
        await navigator.share({files:[file], title:invoiceEmailSubject});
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
    stopCamera();
    originalPhoto = null;
    resetReceipt();
    if(draftUrl) URL.revokeObjectURL(draftUrl);
    draftUrl = null;
    draftButton.hidden = true;
    openCrop.hidden = true;
    openCrop.disabled = false;
    clearCrop();
    form.reset();
    resetMetadataFields();
    applyTax.disabled = true;
    sourceTaxes = [];
    scannedTillReceipt = false;
    metadataEdit.open = false;
    rowEdit.open = false;
    correction.open = false;
    correction.hidden = true;
    photo.disabled = startScan.disabled = pickPhoto.disabled = false;
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    photoUrl = null;
    byId("invoiceImage").removeAttribute("src");
    byId("invoiceText").textContent = "";
    reference.hidden = true;
    status.textContent = "";
    rowsNode.replaceChildren();
    addRow();
    refresh();
  };
}

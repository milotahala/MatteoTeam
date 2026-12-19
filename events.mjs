
const fmt = new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Berlin",year:"numeric",month:"2-digit",day:"2-digit"});
const key = d => {const p=Object.fromEntries(fmt.formatToParts(d).map(x=>[x.type,x.value]));return p.year+"-"+p.month+"-"+p.day;};
const date = k => new Date(k+"T12:00:00Z");
const add = (k,n)=>{const d=date(k);d.setUTCDate(d.getUTCDate()+n);return key(d);};
const monday=k=>add(k,-((date(k).getUTCDay()+6)%7));
const dayFmt = new Intl.DateTimeFormat("de-DE",{weekday:"long",day:"2-digit",month:"2-digit",timeZone:"Europe/Berlin"});
const clock = new Intl.DateTimeFormat("de-DE",{hour:"2-digit",minute:"2-digit",timeZone:"Europe/Berlin"});
async function get(url){const c=new AbortController();const t=setTimeout(()=>c.abort(),12000);try{const r=await fetch(url,{signal:c.signal});if(!r.ok)throw Error("HTTP "+r.status);const data=await r.json();if(!Array.isArray(data))throw Error("Format");return data;}finally{clearTimeout(t);}}
export function setupEvents({canUse,canEdit,owner}){
 const el=id=>document.getElementById(id), out=el("evDays"), status=el("evStatus"), form=el("evForm");
 let start=monday(key(new Date())), request=0, automatic=[], notes=[];
 const storage=()=> "matteoEvents:v1:"+owner();
 const load=()=>{if(!canEdit())return [];try{const rows=JSON.parse(localStorage.getItem(storage())||"[]");return Array.isArray(rows)?rows:[];}catch{return [];}};
 const save=()=>{if(!canEdit())throw Error("Keine Berechtigung");localStorage.setItem(storage(),JSON.stringify(notes));};
 const node=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 const shortDate=new Intl.DateTimeFormat("de-DE",{day:"2-digit",month:"2-digit",year:"numeric",timeZone:"Europe/Berlin"});
 const style=document.createElement("style");
 style.textContent=`
 #viewEvents .ev-heading{font-size:13px;font-weight:750;letter-spacing:.06em;text-transform:uppercase;opacity:.8;margin:18px 0 2px}
 #viewEvents .ev-card{display:grid;grid-template-columns:44px minmax(0,1fr);gap:12px;padding:14px;border:1px solid #8885;border-left:3px solid var(--ev-accent);border-radius:16px;background:#8881;align-items:start}
 #viewEvents .ev-icon{display:grid;place-items:center;width:44px;height:44px;border-radius:12px;background:var(--ev-tint);font-size:23px}
 #viewEvents .ev-content{display:grid;gap:6px;min-width:0}
 #viewEvents .ev-title{font-size:16px;line-height:1.35;overflow-wrap:anywhere}
 #viewEvents .ev-meta{font-size:13px;line-height:1.4;opacity:.85}
 #viewEvents .ev-tag{font-size:11px;font-weight:750;letter-spacing:.04em;text-transform:uppercase;color:var(--ev-ink)}
 #viewEvents .ev-source{display:inline-flex;align-items:center;justify-content:center;min-height:32px;padding:5px 11px;border:1px solid #8887;border-radius:9px;color:inherit;text-decoration:none;font-size:12px;font-weight:650;width:max-content;max-width:100%}
 #viewEvents .ev-source:hover{background:#8883}
 #viewEvents .ev-tools{display:flex;flex-wrap:wrap;gap:7px;align-items:center}
 #viewEvents .ev-nav{display:grid;grid-template-columns:1fr 1fr 1fr;gap:7px;margin:12px 0}
 #viewEvents .ev-nav button{min-width:0;padding:9px 5px;font-size:12px;min-height:38px;white-space:normal}
 #viewEvents #evWeek{display:block;font-size:15px;text-align:center;padding:5px}
 #viewEvents #evStatus{font-size:12px;line-height:1.5;opacity:.82}
 #viewEvents .ev-calendars a{color:inherit;text-decoration:none;border:1px solid #8885;border-radius:10px;padding:10px;font-size:13px}
 #viewEvents .ev-empty{font-size:14px;opacity:.8;padding:14px;border:1px dashed #8885;border-radius:12px}
 `;
 document.head.append(style);
 function category(e){
  if(/fortuna/i.test(e.title))return ["Fortuna Düsseldorf","⚽","#c83c52","#c83c5228","#ef9ba8"];
  if(/weihnachtsmarkt/i.test(e.title)||e.category==="Markt")return ["Markt","🎄","#479b78","#479b7828","#86c9a9"];
  if(e.category==="Konzert")return ["Konzert","🎤","#9364ce","#9364ce28","#cdb1f1"];
  if(e.category==="Messe")return ["Messe","🏢","#538ecb","#538ecb28","#a1c9f3"];
  if(e.category==="Sport")return ["Sport","🏆","#c83c52","#c83c5228","#ef9ba8"];
  if(e.where==="Nordrhein-Westfalen")return ["Feiertag","📅","#c79549","#c7954928","#e9c78e"];
  return [e.category||"Event","🎉","#c79549","#c7954928","#e9c78e"];
 }
 function card(e,period){
  const [label,emoji,accent,tint,ink]=category(e), article=node("article");article.className="ev-card";
  article.style.setProperty("--ev-accent",accent);article.style.setProperty("--ev-tint",tint);article.style.setProperty("--ev-ink",ink);
  const icon=node("span",emoji);icon.className="ev-icon";icon.setAttribute("aria-hidden","true");
  const content=node("div");content.className="ev-content";
  const tag=node("span",label);tag.className="ev-tag";
  const title=node("strong",e.title);title.className="ev-title";
  const when=node("div",period||dayFmt.format(date(e.date)));when.className="ev-meta";
  content.append(tag,title,when);
  if(e.where){const place=node("div",e.where);place.className="ev-meta";content.append(place);}
  const tools=node("div");tools.className="ev-tools";
  try{const u=new URL(e.source);if(["https:","http:"].includes(u.protocol)){const link=node("a","Quelle ↗");link.className="ev-source";link.href=u.href;link.target="_blank";link.rel="noopener noreferrer";tools.append(link);}}catch{}
  if(e.manual&&canEdit()){const del=node("button","Löschen");del.type="button";del.className="ev-source ghost";del.onclick=()=>{if(!canEdit()||!confirm("Eintrag löschen?"))return;notes=notes.filter(x=>x.id!==e.id);try{save();render();}catch{status.textContent="Speichern nicht möglich.";}};tools.append(del);}
  content.append(tools);
  const detail=node("small",e.manual?"Manuell eingetragen · nicht automatisch verifiziert":e.label||"");detail.className="ev-meta";content.append(detail);
  article.append(icon,content);return article;
 }
 function render(){
  if(!canUse())return;
  el("evWeek").textContent=shortDate.format(date(start))+" – "+shortDate.format(date(add(start,6)));
  out.replaceChildren();
  const events=[...automatic,...notes].filter(e=>e.date>=start&&e.date<=add(start,6)).sort((a,b)=>a.date.localeCompare(b.date));
  const market=events.filter(e=>!e.manual&&e.title==="Düsseldorfer Weihnachtsmarkt");
  if(market.length){
   const h=node("h3","Laufende Highlights");h.className="ev-heading";out.append(h);
   const period=market.length===7?"Diese Woche täglich":market.map(e=>dayFmt.format(date(e.date))).join(" · ");
   const holidayHours=market.flatMap(e=>e.date==="2026-12-24"?["24.12.: 11:00–15:00 Uhr"]:e.date==="2026-12-26"?["26.12.: 14:00–21:00 Uhr"]:[]);
   const highlight=holidayHours.length?{...market[0],where:market[0].where+" · "+holidayHours.join(" · "),source:market[0].source+"/faq"}:market[0];
   out.append(card(highlight,period));
  }
  const singles=events.filter(e=>!market.includes(e));
  const football=singles.filter(e=>/fortuna/i.test(e.title));
  if(football.length){const h=node("h3","Fortuna · Spiele");h.className="ev-heading";out.append(h);football.forEach(e=>out.append(card(e)));}
  const others=singles.filter(e=>!football.includes(e));
  if(others.length){const h=node("h3","Weitere Termine");h.className="ev-heading";out.append(h);others.forEach(e=>out.append(card(e)));}
  if(!events.length){const empty=node("p","Keine Veranstaltungen in den bisher geladenen Daten. Offizielle Kalender beachten.");empty.className="ev-empty";out.append(empty);}
 }
 async function refresh(){
  if(!canUse())return;
  const id=++request, week=start, uid=owner();automatic=[];notes=load();
  status.textContent="Quellen werden geladen …";render();
  const end=add(week,6), season=Number(week.slice(0,4))-(Number(week.slice(5,7))<7?1:0);
  const urls=["https://api.openligadb.de/getmatchdata/bl1/"+season,"https://api.openligadb.de/getmatchdata/bl2/"+season,"https://api.openligadb.de/getmatchdata/bl3/"+season,"https://openholidaysapi.org/PublicHolidays?countryIsoCode=DE&subdivisionCode=DE-NW&languageIsoCode=DE&validFrom="+week+"&validTo="+end];
  const result=await Promise.allSettled(urls.map(get));if(id!==request||!canUse()||owner()!==uid)return;
  const seen=new Set();let football=0;
  for(let i=0;i<3;i++){if(result[i].status!=="fulfilled")continue;football++;for(const m of result[i].value){
   const home=/fortuna d.sseldorf/i.test(m.team1?.teamName||"");
   const away=/fortuna d.sseldorf/i.test(m.team2?.teamName||"");
   if(!home&&!away)continue;
   const dt=new Date(m.matchDateTimeUTC);if(!Number.isFinite(dt.getTime()))continue;
   const k=key(dt);if(k<week||k>end||seen.has(m.matchID))continue;seen.add(m.matchID);
   automatic.push({date:k,title:m.team1.teamName+" – "+(m.team2?.teamName||"Gegner offen"),where:clock.format(dt)+" Uhr · "+(home?"Heimspiel":"Auswärtsspiel"),source:"https://www.f95.de/",label:"OpenLigaDB · Termin offiziell gegenprüfen",impact:2});
  }}
  // Officially dated fixtures remain visible if the community API is unavailable.
  const officialFixtures=[
   {date:"2026-12-11",title:"Viktoria Köln – Fortuna Düsseldorf",where:"19:00 Uhr · Auswärtsspiel",source:"https://www.fussball.de/mannschaft/fortuna-duesseldorf-fortuna-duesseldorf-niederrhein/-/saison/2627/team-id/011MI8V6DO000000VTVG0001VTR8C1K7",label:"DFB / FUSSBALL.DE · gespeicherter Termin"},
   {date:"2026-12-20",title:"Fortuna Düsseldorf – Rot-Weiss Essen",where:"19:30 Uhr · Heimspiel · MERKUR SPIEL-ARENA",source:"https://www.dfb.de/news/spieltage-16-bis-20-zeitgenau-terminiert/",label:"DFB · gespeicherter offizieller Termin"}
  ];
  let fallback=0;
  for(const f of officialFixtures){if(f.date<week||f.date>end||automatic.some(e=>e.date===f.date&&/fortuna/i.test(e.title)))continue;automatic.push(f);fallback++;}
  const localHighlights=[{"date":"2026-12-17","title":"Klassik Radio – Die Nacht der Filmmusik","where":"20:00 Uhr · Mitsubishi Electric HALLE","category":"Konzert","source":"https://www.mitsubishi-electric-halle.de/event/klassik-radio-live-in-concert-17-12-2026"},{"date":"2026-12-18","title":"NHL Global Series – Ottawa Senators / Chicago Blackhawks","where":"19:00 Uhr · PSD BANK DOME","category":"Sport","source":"https://www.visitduesseldorf.de/erleben/veranstaltungen/sport/nhl-in-duesseldorf"},{"date":"2026-12-19","title":"NHL Global Series – Open Practice","where":"11:00 Uhr · PSD BANK DOME","category":"Sport","source":"https://www.psd-bank-dome.de/events-tickets/eventkalender"},{"date":"2026-12-19","title":"Weihnachten mit Guildo Horn","where":"19:00 Uhr · Mitsubishi Electric HALLE","category":"Konzert","source":"https://www.mitsubishi-electric-halle.de/event/guildo-horn-die-orthopaedischen-struempfe-19-12-2026"},{"date":"2026-12-20","title":"NHL Global Series – Ottawa Senators / Chicago Blackhawks","where":"PSD BANK DOME · Uhrzeit siehe Quelle","category":"Sport","source":"https://www.visitduesseldorf.de/erleben/veranstaltungen/sport/nhl-in-duesseldorf"}];
  for(const e of localHighlights)if(e.date>=week&&e.date<=end)automatic.push({...e,label:"Veranstalter · Stand 11.12.2026"});
  const christmasHighlights=[
   {"date":"2026-12-21","title":"Höhner Weihnacht 2026","where":"19:30 Uhr · Tonhalle Düsseldorf","category":"Konzert","source":"https://meyer-konzerte.de/event/hoehner-weihnacht-2026/?date=20261221"},
   {"date":"2026-12-22","title":"Höhner Weihnacht 2026","where":"19:30 Uhr · Tonhalle Düsseldorf","category":"Konzert","source":"https://meyer-konzerte.de/event/hoehner-weihnacht-2026/?date=20261221"},
   {"date":"2026-12-23","title":"O du fröhliche – Deutschland singt!","where":"18:00 Uhr · MERKUR SPIEL-ARENA","category":"Konzert","source":"https://www.merkur-spiel-arena.de/event/o-du-froehliche-deutschland-singt-23-12-2026"},
   {"date":"2026-12-23","title":"Düsseldorfer EG – ECDC Memmingen","where":"19:30 Uhr · Heimspiel · PSD BANK DOME","category":"Sport","source":"https://www.deg-eishockey.de/gamecenter/3cfad10e8349a8886f1c81db44b87085/"}
  ];
  for(const e of christmasHighlights)if(e.date>=week&&e.date<=end)automatic.push({...e,label:"Veranstalter · Stand 19.12.2026"});
  if(result[3].status==="fulfilled")for(const h of result[3].value){for(let k=week;k<=end;k=add(k,1))if(k>=h.startDate&&k<=h.endDate)automatic.push({date:k,title:h.name?.find(n=>n.language==="DE")?.text||h.name?.[0]?.text||"Feiertag",where:"Nordrhein-Westfalen",source:"https://www.openholidaysapi.org/de/",label:"OpenHolidays · Feiertagsdaten",impact:1});}
  for(let k=week;k<=end;k=add(k,1))if(k>="2026-11-19"&&k<="2026-12-30"&&k!=="2026-11-22"&&k!=="2026-12-25")automatic.push({date:k,title:"Düsseldorfer Weihnachtsmarkt",where:"Innenstadt / Altstadt",source:"https://www.visitduesseldorf.de/erleben/veranstaltungen/weihnachtsmarkt-duesseldorf",label:"Offizieller Veranstaltungskalender · Saison 2026",impact:1});
  status.textContent="Fußball: "+(football?"Ligaquellen geladen ("+football+"/3)":"Live-Daten nicht erreichbar")+(fallback?" · "+fallback+" gespeicherte offizielle Termine":"")+" · Feiertage: "+(result[3].status==="fulfilled"?"geladen":"nicht verfügbar")+" · Konzerte, Messen und weitere Events: offizielle Kalender prüfen.";
  render();
 }
 el("evPrev").onclick=()=>{start=add(start,-7);refresh();};el("evNext").onclick=()=>{start=add(start,7);refresh();};el("evRefresh").onclick=refresh;
 form.onsubmit=e=>{e.preventDefault();if(!canEdit())return;const f=new FormData(form);const source=String(f.get("source"));try{const u=new URL(source);if(!["https:","http:"].includes(u.protocol))throw Error();}catch{status.textContent="Bitte gültigen Quellenlink eingeben.";return;}
 notes=load();notes.push({id:crypto.randomUUID(),date:String(f.get("date")),title:String(f.get("title")),where:String(f.get("where")),source,category:String(f.get("category")||""),manual:true});try{save();form.reset();render();}catch{status.textContent="Speichern nicht möglich.";}};
 return {open(){if(!canUse())return;form.closest("details").hidden=!canEdit();start=monday(key(new Date()));refresh();}};
}

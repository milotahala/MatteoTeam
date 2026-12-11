
const fmt = new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Berlin",year:"numeric",month:"2-digit",day:"2-digit"});
const key = d => {const p=Object.fromEntries(fmt.formatToParts(d).map(x=>[x.type,x.value]));return p.year+"-"+p.month+"-"+p.day;};
const date = k => new Date(k+"T12:00:00Z");
const add = (k,n)=>{const d=date(k);d.setUTCDate(d.getUTCDate()+n);return key(d);};
const monday=k=>add(k,-((date(k).getUTCDay()+6)%7));
const dayFmt = new Intl.DateTimeFormat("de-DE",{weekday:"long",day:"2-digit",month:"2-digit",timeZone:"Europe/Berlin"});
const clock = new Intl.DateTimeFormat("de-DE",{hour:"2-digit",minute:"2-digit",timeZone:"Europe/Berlin"});
const levels=["Normal","Erhöht","Hoch","Sehr hoch"], colors=["#237a49","#a06b12","#b75b15","#a32339"];
export function forecast(k,events){
 const dow=date(k).getUTCDay(), base=dow===6?2:dow===5||dow===0?1:0;
 const level=Math.min(3,base+Math.max(0,...events.map(e=>e.impact)));
 return {level,peak:dow===0||dow===6?"12–22 Uhr":dow===5?"17–23 Uhr":"17–21 Uhr",staff:[[0,0,0],[0,1,1],[1,1,2],[2,2,3]][level]};
}
async function get(url){const c=new AbortController();const t=setTimeout(()=>c.abort(),12000);try{const r=await fetch(url,{signal:c.signal});if(!r.ok)throw Error("HTTP "+r.status);const data=await r.json();if(!Array.isArray(data))throw Error("Format");return data;}finally{clearTimeout(t);}}
export function setupEvents({canUse,owner}){
 const el=id=>document.getElementById(id), out=el("evDays"), status=el("evStatus"), form=el("evForm");
 let start=monday(key(new Date())), request=0, automatic=[], notes=[];
 const storage=()=> "matteoEvents:v1:"+owner();
 const load=()=>{try{const rows=JSON.parse(localStorage.getItem(storage())||"[]");return Array.isArray(rows)?rows:[];}catch{return [];}};
 const save=()=>localStorage.setItem(storage(),JSON.stringify(notes));
 const node=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 function render(){
  if(!canUse())return;
  el("evWeek").textContent=start+" – "+add(start,6);
  out.replaceChildren();
  for(let i=0;i<7;i++){
   const k=add(start,i), events=[...automatic,...notes].filter(e=>e.date===k), f=forecast(k,events);
   const card=node("article");card.style.cssText="border:1px solid #8886;border-radius:14px;padding:12px;display:grid;gap:8px";
   const h=node("strong",dayFmt.format(date(k))+" · "+levels[f.level]);h.style.color=colors[f.level];card.append(h);
   const bar=node("div");bar.style.cssText="height:8px;background:#8883;border-radius:8px;overflow:hidden";const fill=node("div");fill.style.cssText="height:100%;width:"+((f.level+1)*25)+"%;background:"+colors[f.level];bar.append(fill);card.append(bar);
   card.append(node("div","Prognose · Stoßzeit: "+f.peak),node("div","Personal zusätzlich: Küche +"+f.staff[0]+" · Pizza +"+f.staff[1]+" · Service +"+f.staff[2]));
   card.append(node("small",f.level>=2?"Waren am Vortag prüfen / rechtzeitig bestellen; Teig und Soßen nach HACCP vorbereiten.":"Normaler Warenbedarf; Bestand prüfen."));
   if(!events.length)card.append(node("small","Keine Events in den geladenen Daten (nicht vollständig)."));
   for(const e of events){
    const row=node("div");row.style.cssText="border-top:1px solid #8884;padding-top:8px";
    row.append(node("strong",e.title),node("div",e.where||""),node("small",e.manual?"Manuell eingetragen · nicht automatisch verifiziert":e.label||"Quelle"));
    try{const u=new URL(e.source);if(u.protocol==="https:"||u.protocol==="http:"){const a=node("a"," · Quelle");a.href=u.href;a.target="_blank";a.rel="noopener noreferrer";row.append(a);}}catch{}
    if(e.manual){const b=node("button","Löschen");b.type="button";b.className="ghost";b.onclick=()=>{if(!canUse()||!confirm("Eintrag löschen?"))return;notes=notes.filter(x=>x.id!==e.id);try{save();render();}catch{status.textContent="Speichern nicht möglich.";}};row.append(b);}
    card.append(row);
   }
   out.append(card);
  }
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
   if(!/fortuna d.sseldorf/i.test(m.team1?.teamName||""))continue;
   const dt=new Date(m.matchDateTimeUTC);if(!Number.isFinite(dt.getTime()))continue;
   const k=key(dt);if(k<week||k>end||seen.has(m.matchID))continue;seen.add(m.matchID);
   automatic.push({date:k,title:m.team1.teamName+" – "+(m.team2?.teamName||"Gegner offen"),where:clock.format(dt)+" · Heimspiel",source:"https://www.f95.de/",label:"OpenLigaDB · Termin offiziell gegenprüfen",impact:2});
  }}
  if(result[3].status==="fulfilled")for(const h of result[3].value){for(let k=week;k<=end;k=add(k,1))if(k>=h.startDate&&k<=h.endDate)automatic.push({date:k,title:h.name?.find(n=>n.language==="DE")?.text||h.name?.[0]?.text||"Feiertag",where:"Nordrhein-Westfalen",source:"https://www.openholidaysapi.org/de/",label:"OpenHolidays · Feiertagsdaten",impact:1});}
  for(let k=week;k<=end;k=add(k,1))if(k>="2026-11-19"&&k<="2026-12-30"&&k!=="2026-11-22"&&k!=="2026-12-25")automatic.push({date:k,title:"Düsseldorfer Weihnachtsmarkt",where:"Innenstadt / Altstadt",source:"https://www.visitduesseldorf.de/erleben/veranstaltungen/weihnachtsmarkt-duesseldorf",label:"Offizieller Veranstaltungskalender · Saison 2026",impact:1});
  status.textContent="Fußball: "+football+"/3 Ligaquellen geladen · Feiertage: "+(result[3].status==="fulfilled"?"geladen":"nicht verfügbar")+" · Weitere Events manuell prüfen.";
  render();
 }
 el("evPrev").onclick=()=>{start=add(start,-7);refresh();};el("evNext").onclick=()=>{start=add(start,7);refresh();};el("evRefresh").onclick=refresh;
 form.onsubmit=e=>{e.preventDefault();if(!canUse())return;const f=new FormData(form);const source=String(f.get("source"));try{const u=new URL(source);if(!["https:","http:"].includes(u.protocol))throw Error();}catch{status.textContent="Bitte gültigen Quellenlink eingeben.";return;}
 notes=load();notes.push({id:crypto.randomUUID(),date:String(f.get("date")),title:String(f.get("title")),where:String(f.get("where")),source,impact:Number(f.get("impact")),manual:true});try{save();form.reset();render();}catch{status.textContent="Speichern nicht möglich.";}};
 return {open(){start=monday(key(new Date()));refresh();}};
}

const {onDocumentCreated, onDocumentUpdated, onDocumentCreatedWithAuthContext, onDocumentWrittenWithAuthContext} = require("firebase-functions/v2/firestore");
const {initializeApp} = require("firebase-admin/app");
const {getFirestore, FieldValue} = require("firebase-admin/firestore");
const {getMessaging} = require("firebase-admin/messaging");

initializeApp();

const SUPERADMIN_UID = "zHjssSqBb4W1iffwCs9RJmfUVYJ3";

exports.notifySuperAdminOutsideRadius = onDocumentUpdated({
  document:"timeClock/{recordId}",
  region:"europe-west1"
}, async event => {
  const before = event.data.before.data() || {};
  const after = event.data.after.data() || {};
  if(before.geofenceAlert?.active || !after.geofenceAlert?.active) return;

  const db = getFirestore();
  const tokenSnapshot = await db.collection("fcmTokens")
    .where("uid", "==", SUPERADMIN_UID)
    .where("active", "==", true)
    .get();
  if(tokenSnapshot.empty) return;

  const distance = Math.round(after.geofenceAlert.distanceMeters || 0);
  const employee = after.userName || "Ein Mitarbeiter";
  const tokens = tokenSnapshot.docs.map(item => item.data().token).filter(Boolean);
  const response = await getMessaging().sendEachForMulticast({
    tokens,
    notification:{
      title:"⚠️ MatteoTeam Standort-Alarm",
      body:`${employee} ist seit mehr als 1 Minute außerhalb des 30-m-Radius (${distance} m).`
    },
    data:{type:"geofence", recordId:event.params.recordId},
    webpush:{
      notification:{requireInteraction:true, vibrate:[250,120,250], tag:`geofence-${event.params.recordId}`},
      fcmOptions:{link:"https://milotahala.github.io/MatteoTeam/#stempeluhr"}
    }
  });

  const invalidCodes = new Set([
    "messaging/registration-token-not-registered",
    "messaging/invalid-registration-token"
  ]);
  const cleanup = [];
  response.responses.forEach((result, index) => {
    if(!result.success && invalidCodes.has(result.error?.code)){
      cleanup.push(tokenSnapshot.docs[index].ref.update({active:false, disabledAt:FieldValue.serverTimestamp()}));
    }
  });
  await Promise.all(cleanup);
});

exports.notifyNewAnnouncement = onDocumentCreated({
  document:"announcements/{announcementId}",
  region:"europe-west1"
}, async event => {
  const announcement = event.data?.data();
  if(!announcement?.text) return;

  const db = getFirestore();
  const tokenSnapshot = await db.collection("fcmTokens")
    .where("active", "==", true)
    .get();
  const recipients = tokenSnapshot.docs.filter(item =>
    item.data().token && item.data().uid !== announcement.authorId
  );
  if(!recipients.length) return;

  const title = announcement.important ? "Wichtige Mitteilung" : "Neue Mitteilung";
  const body = `${announcement.authorName || "Matteo Team"}: ${String(announcement.text).slice(0, 160)}`;
  const invalidCodes = new Set([
    "messaging/registration-token-not-registered",
    "messaging/invalid-registration-token"
  ]);
  const cleanup = [];
  for(let start = 0; start < recipients.length; start += 500){
    const batch = recipients.slice(start, start + 500);
    const response = await getMessaging().sendEachForMulticast({
      tokens:batch.map(item => item.data().token),
      notification:{title, body},
      data:{type:"announcement", announcementId:event.params.announcementId},
      webpush:{
        notification:{
          icon:"https://milotahala.github.io/MatteoTeam/icons/icon-192.png",
          badge:"https://milotahala.github.io/MatteoTeam/icons/icon-192.png",
          tag:`announcement-${event.params.announcementId}`
        },
        fcmOptions:{link:"https://milotahala.github.io/MatteoTeam/#mitteilungen"}
      }
    });
    response.responses.forEach((result, index) => {
      if(!result.success && invalidCodes.has(result.error?.code)){
        cleanup.push(batch[index].ref.update({
          active:false, disabledAt:FieldValue.serverTimestamp()
        }));
      }
    });
  }
  await Promise.all(cleanup);
});

exports.syncReportedSicknessToWeeklyPlan = onDocumentCreatedWithAuthContext({
  document:"sickLeave/{id}", region:"europe-west1"
}, async event => {
  const item = event.data?.data();
  if(!item || item.status !== "pending" || !event.authId || event.authId !== item.staffId || ["unauthenticated","api_key"].includes(event.authType)) return;
  const start = Date.parse(item.from + "T12:00:00Z");
  const end = Date.parse(item.to + "T12:00:00Z");
  const step = 86400000;
  if(!Number.isFinite(start) || !Number.isFinite(end) || end < start || end-start >= 366*step) return;
  if(new Date(start).toISOString().slice(0,10) !== item.from || new Date(end).toISOString().slice(0,10) !== item.to) return;
  const db = getFirestore();
  const weeks = new Map();
  for(let t=start;t<=end;t+=step){
    const idx = (new Date(t).getUTCDay()+6)%7;
    const week = new Date(t-idx*step).toISOString().slice(0,10);
    if(!weeks.has(week)) weeks.set(week,[]);
    weeks.get(week).push(idx);
  }
  await db.runTransaction(async tx => {
    const current = await tx.get(event.data.ref);
    if(!current.exists || current.get("status") !== "pending" || current.get("weeklyPlanSyncedAt")) return;
    if(current.get("staffId") !== item.staffId || current.get("from") !== item.from || current.get("to") !== item.to) return;
    const refs = [...weeks.keys()].map(week=>db.collection("weeklyPlans").doc(week));
    const snaps = await tx.getAll(...refs);
    snaps.forEach(snap=>{
      const data = snap.data() || {};
      const entries = {...(data.entries || {})};
      const own = {...(entries[item.staffId] || {})};
      for(const day of weeks.get(snap.id)) own[day] = "Krank";
      entries[item.staffId] = own;
      tx.set(snap.ref,{...data,weekStart:snap.id,entries,updatedBy:item.staffId,updatedAt:FieldValue.serverTimestamp()});
    });
    tx.update(event.data.ref,{weeklyPlanSyncedAt:FieldValue.serverTimestamp()});
  });
});

exports.notifyAffectedWeeklyPlanStaff = onDocumentWrittenWithAuthContext({
  document:"weeklyPlans/{week}", region:"europe-west1"
}, async event => {
  const week = event.params.week;
  if(!/^\d{4}-\d{2}-\d{2}$/.test(week) || !event.data?.after.exists) return;
  const db = getFirestore();
  if(!["service_account","system"].includes(event.authType)){
    if(!event.authId || ["unauthenticated","api_key"].includes(event.authType)) return;
    const actor = await db.collection("users").doc(event.authId).get();
    if(!["admin","superadmin"].includes(actor.get("role"))) return;
  }
  const before = event.data.before.data()?.entries || {};
  const after = event.data.after.data()?.entries || {};
  const view = (entries,uid) => JSON.stringify(Array.from({length:7},(_,i)=>entries[uid]?.[i] || ""));
  for(const uid of new Set([...Object.keys(before),...Object.keys(after)])){
    if(view(before,uid) === view(after,uid)) continue;
    const records = await db.collection("fcmTokens").where("uid","==",uid).where("active","==",true).get();
    const tokens = [...new Set(records.docs.map(doc=>doc.get("token")).filter(Boolean))];
    for(let i=0;i<tokens.length;i+=500){
      await getMessaging().sendEachForMulticast({
        tokens:tokens.slice(i,i+500),
        notification:{
          title:event.data.before.exists ? "Dein Wochenplan wurde geändert" : "Neuer Wochenplan",
          body:"Woche ab " + week.split("-").reverse().join(".")
        },
        data:{type:"weeklyPlan",week},
        webpush:{notification:{tag:"weekly-plan-"+week},fcmOptions:{link:"https://milotahala.github.io/MatteoTeam/#wochenplan"}}
      });
    }
  }
});

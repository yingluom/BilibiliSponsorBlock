import {publicNames,rankingName} from './nicknames.mjs';
const date=t=>new Date(t).toISOString().slice(0,10);
export const day=()=>date(Date.now()+28800000);
const label=id=>"贡献者 "+id.slice(0,8);
const started="2026-12-05T03:00:00.000Z";
export async function stats(db,actor,year,calendar,person){
 const today=day(), t=Date.parse(today), days=i=>date(t-i*86400000);
 const q=(sql,...args)=>db.prepare(sql).bind(...args).all().then(r=>r.results);
 const base={apiVersion:1,today,timezone:"Asia/Shanghai",generatedAt:new Date().toISOString(),collectionStartedAt:started};
 if(!person){
 const [top,save,segments,[total],[people]]=await Promise.all([
 q("SELECT actor,count(*) submissions,count(DISTINCT video) videos FROM credits WHERE day=? GROUP BY actor ORDER BY submissions DESC,actor LIMIT 5",today),
 q("SELECT c.actor,sum(n) skips,sum(ms) savedMs FROM hits h JOIN credits c ON c.id=h.id WHERE h.day=? GROUP BY c.actor ORDER BY savedMs DESC,c.actor LIMIT 5",today),
 q("SELECT id,n skips,ms savedMs FROM hits WHERE day=? ORDER BY n DESC,id LIMIT 10",today),
 q("SELECT coalesce(sum(n),0) skips,coalesce(sum(ms),0) savedMs FROM hits WHERE day=?",today),
 q("SELECT count(DISTINCT actor) contributors FROM credits WHERE day=?",today)]);
 const names=await publicNames(db,[...new Set([...top,...save].map(row=>row.actor))]);
 const users=rows=>rows.map(({actor,...v})=>({publicUserID:actor,userName:rankingName(actor,names),...v}));
 return {...base,totals:{...total,...people},topSaved:users(save),topSubmissions:users(top),topSegments:segments.map(segment)};
 }
 const submissions=await q("SELECT day date,count(*) count FROM credits WHERE actor=? AND day BETWEEN ? AND ? GROUP BY day",actor,year+"-01-01",year+"-12-31");
 const head={...base,year,publicUserID:actor,submissions};
 if(calendar)return head;
 const rows=await q("SELECT day date,sum(n) skips,sum(ms) savedMs FROM credits c JOIN hits h ON h.id=c.id WHERE c.actor=? AND h.day BETWEEN ? AND ? GROUP BY h.day".replace("SELECT day date","SELECT h.day date"),actor,days(89),today);
 const byDate=new Map(rows.map(r=>[r.date,r]));
 const best=async(metric,since)=> (await q("SELECT h.id,sum(h.n) skips,sum(h.ms) savedMs FROM credits c JOIN hits h ON c.id=h.id WHERE c.actor=? AND h.day>=? GROUP BY h.id ORDER BY "+metric+" DESC,h.id LIMIT 10",actor,since)).map(segment);
 const ranks=async(since)=>({bySkips:await best("skips",since),bySavedMs:await best("savedMs",since)});
 const [counts]=await q("SELECT count(*) submissions,coalesce(sum(action='skip'),0) skipSegments FROM credits c JOIN mark_meta m ON m.id=c.id WHERE actor=?",actor);
 const [usage]=await q("SELECT count(DISTINCT h.id) usedSegments,coalesce(sum(n),0) skips,coalesce(sum(ms),0) savedMs FROM credits c JOIN hits h ON h.id=c.id WHERE actor=?",actor);
 const score="coalesce((SELECT sum(CASE choice WHEN 'up' THEN 1 ELSE -1 END) FROM community_votes v WHERE v.videoID=c.video AND v.target=c.id AND v.kind='quality'),0)";
 const [pos]=await q("SELECT count(*) positiveSegments FROM credits c WHERE c.actor=? AND "+score+">0",actor);
 const rec=await q("SELECT c.id,m.action actionType,m.created timeSubmitted,"+score+" score,(SELECT sum(n) FROM hits h WHERE h.id=c.id) skips FROM credits c JOIN mark_meta m ON m.id=c.id WHERE actor=? ORDER BY m.created DESC,c.id LIMIT 10",actor);
 const recentSubmissions=rec.map(r=>({...segment({...r,savedMs:0}),timeSubmitted:r.timeSubmitted,actionType:r.actionType,status:r.score<=-2?"hidden":"visible",positive:r.score>0}));
 const nickRow=await db.prepare("SELECT nickname FROM public_nicknames WHERE actor=?").bind(actor).first();
 return {...head,lifetime:{...counts,...usage,...pos},recentSubmissions,userName:nickRow?.nickname||label(actor),todaySubmissions:submissions.find(r=>r.date===today)?.count||0,detailStart:days(6),submissionBasis:"existing_segments",
 impact:Array.from({length:90},(_,i)=>{const date=days(89-i),before=date<started.slice(0,10);return byDate.has(date)?{...byDate.get(date),status:"partial"}:{date,skips:before?null:0,savedMs:before?null:0,status:before?"unavailable":"partial"}}),
 categories:[],topSegments:await ranks(days(6)),historicalTopSegments:await ranks("0000")};
}
function segment({id,skips,savedMs}){const [videoID,cid,startTime,endTime,category]=JSON.parse(atob(id.replaceAll("-","+").replaceAll("_","/")));return {uuid:id.slice(0,128),videoID,cid,startTime,endTime,category,part:null,title:null,skips,savedMs};}

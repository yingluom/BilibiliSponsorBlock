import { day } from "./stats.mjs";

export async function overview(db) {
    const today = day();
    const days = Array.from({length:14}, (_, i) =>
        new Date(Date.parse(today) - (13-i)*86400000).toISOString().slice(0,10));
    const [history, marks, hits, authors, submissions, dailyHits] = await db.batch([
        db.prepare("SELECT counts, refreshed FROM history_counts WHERE id=1"),
        db.prepare(`SELECT category,count(*) n FROM community_marks m WHERE action!='skip' OR NOT EXISTS
            (SELECT 1 FROM public_segments p WHERE p.videoID=m.videoID AND p.cid=m.cid AND p.startTime=m.startTime AND p.endTime=m.endTime AND p.category=m.category) GROUP BY category`),
        db.prepare("SELECT coalesce(sum(n),0) skips,coalesce(sum(ms),0) savedMs FROM hits"),
        db.prepare("SELECT count(DISTINCT actor) contributors FROM credits"),
        db.prepare("SELECT day,count(*) submissions,count(DISTINCT actor) contributors FROM credits WHERE day BETWEEN ? AND ? GROUP BY day").bind(days[0],today),
        db.prepare("SELECT day,sum(n) skips,sum(ms) savedMs FROM hits WHERE day BETWEEN ? AND ? GROUP BY day").bind(days[0],today),
    ]);
    const snapshot = history.results[0];
    const categories = JSON.parse(snapshot.counts);
    for (const {category,n} of marks.results) categories[category]=(categories[category] ?? 0)+n;
    const byDay = new Map(dailyHits.results.map(r=>[r.day,r]));
    const bySubmission = new Map(submissions.results.map(r=>[r.day,r]));
    const trend = days.map(day => day < "2026-12-05" ? {day,available:false} : {
        day, available:true, submissions:0, contributors:0, skips:0, savedMs:0,
        ...byDay.get(day), ...bySubmission.get(day),
    });
    return {today, historyAsOf:snapshot.refreshed, categories, trend, totals:{
        segments:Object.values(categories).reduce((a,b)=>a+b,0), ...hits.results[0], ...authors.results[0],
    }};
}

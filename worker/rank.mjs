import {publicNames,rankingName,htmlText} from './nicknames.mjs';
const cats={sponsor:"赞助/恰饭",selfpromo:"无偿/自我推广",exclusive_access:"独家访问/抢先体验",interaction:"三连/互动提醒",poi_highlight:"精彩时刻/重点",intro:"过场/开场动画",outro:"鸣谢/结束画面",preview:"回顾/概要",padding:"填充内容/前黑/后黑",filler:"离题闲聊/玩笑",music_offtopic:"音乐:非音乐部分",jumpscare:"惊吓片段"};
const cols={submissions:"提交数量",ms:"节省时间",votes:"收获赞数量",skips:"跳过数量",ports:"绑定搬运视频"};
export async function leaderboard(url,db){
 const sort=url.searchParams.get("sort")||"submissions",category=url.searchParams.get("category")||"";
 if(!Object.hasOwn(cols,sort)||(category&&!Object.hasOwn(cats,category)))return new Response("Invalid filter",{status:400});
 const requestedPage=url.searchParams.get("page")??"1";
 if(!/^[1-9][0-9]{0,8}$/.test(requestedPage))return new Response("Invalid page",{status:400});
 const raw=(await db.prepare("SELECT c.actor,c.id,coalesce((SELECT sum(ms) FROM hits h WHERE h.id=c.id),0) ms,coalesce((SELECT sum(n) FROM hits h WHERE h.id=c.id),0) skips,(SELECT count(*) FROM community_votes v WHERE v.videoID=c.video AND v.target=c.id AND v.kind='quality' AND v.choice='up') votes FROM credits c").all()).results;
 const users=new Map();for(const r of raw){const k=JSON.parse(atob(r.id.replaceAll('-','+').replaceAll('_','/')))[4];if(!Object.hasOwn(cats,k)||(category&&category!==k))continue;
 const u=users.get(r.actor)||{actor:r.actor,submissions:0,ms:0,votes:0,skips:0,ports:0,counts:{}};u.submissions++;for(const m of ['ms','skips','votes'])u[m]+=r[m];u.counts[k]=(u.counts[k]||0)+1;users.set(r.actor,u);}
 if(!category){for(const {actor,ports} of (await db.prepare('SELECT actor,count(*) ports FROM (SELECT actor,bvID,cid FROM port_links UNION SELECT actor,bv,cid FROM page_ports) GROUP BY actor').all()).results){const u=users.get(actor)||{actor,submissions:0,ms:0,votes:0,skips:0,counts:{}};u.ports=ports;users.set(actor,u);}}
 const sorted=[...users.values()].filter(u=>/^[a-f0-9]{64}$/.test(u.actor)).sort((a,b)=>b[sort]-a[sort]||a.actor.localeCompare(b.actor));
 const pageSize=25;
 const pages=Math.max(1,Math.ceil(sorted.length/pageSize));
 const page=Math.min(Number(requestedPage),pages);
 const offset=(page-1)*pageSize;
 const visible=sorted.slice(offset,offset+pageSize);
 const pageLink=(n,label)=>`<a href="?sort=${sort}&amp;category=${category}&amp;page=${n}">${label}</a>`;
 const pagination=`<nav aria-label="排行分页">${page>1?pageLink(page-1,"上一页"):""} <span>第 ${page} / ${pages} 页 · 共 ${sorted.length} 位贡献者</span> ${page<pages?pageLink(page+1,"下一页"):""}</nav>`;

 const names=await publicNames(db,visible.map(u=>u.actor));
 return new Response(`<!doctype html><html lang=zh-CN><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>贡献排行榜 · 空降助手社区版</title><style>html{color-scheme:dark}body{background:#101013;color:#eee;max-width:1200px;margin:6vh auto;padding:0 20px;font:16px/1.7 system-ui}small,a{color:#75d6f2}select{padding:6px}table{width:100%;border-collapse:collapse;background:#1b1b20}td,th{padding:12px;border-bottom:1px solid #333;text-align:left}a{text-decoration:none}summary{cursor:pointer}.scroll{overflow:auto}</style><main><nav><a href="https://yingluom.github.io/">首页</a> · <a href="https://yingluom.github.io/c/">社区数据</a></nav><h1>贡献排行榜</h1><form><input type=hidden name=sort value="${sort}"><label>按类别筛选：<select name=category><option value="">所有</option>${Object.entries(cats).map(([k,v])=>`<option value="${k}" ${k===category?"selected":""}>${v}</option>`).join("")}</select></label><noscript><button>筛选</button></noscript></form><div class=scroll><table><thead><tr><th>排行<th>用户名称${Object.entries(cols).map(([k,v])=>`<th aria-sort="${sort===k?'descending':'none'}"><a href="?sort=${k}&amp;category=${category}">${v}${sort===k?' ▼':''}</a>`).join("")}</tr></thead><tbody>${visible.map((u,i)=>`<tr><td>${offset+i+1}<td><details><summary>${htmlText(rankingName(u.actor,names))}</summary>${Object.entries(u.counts).map(([k,n])=>cats[k]+': '+n).join(' · ')}</details><td>${u.submissions}<td>${(u.ms/60000).toFixed(2)} 分钟<td>${u.votes}<td>${u.skips}<td>${category?"—":u.ports}</tr>`).join("")}</tbody></table></div>${pagination}${sorted.length?'':'<p>暂无符合条件的新社区贡献</p>'}<p>仅统计新社区贡献；旧用户资料不迁移。绑定数按视频分 P 去重，不按广告分类拆分。</p></main><script>document.querySelector("select").onchange=e=>e.target.form.submit()</script></html>`,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store','referrer-policy':'no-referrer'}});
}

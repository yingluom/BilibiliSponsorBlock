export function normalizeNickname(value) {
 if(typeof value!=='string'||value.length>128)return null;
 const name=value.normalize('NFC').trim();
 return [...name].length>=1 && [...name].length<=24 && /^[\p{L}\p{M}\p{N} _-]+$/u.test(name) ? name : null;
}
export async function publicNames(db,actors) {
 if(!actors.length)return new Map();
 const rows=await db.prepare('SELECT actor,nickname FROM public_nicknames WHERE actor IN (SELECT value FROM json_each(?))').bind(JSON.stringify(actors)).all();
 return new Map(rows.results.map(({actor,nickname})=>[actor,nickname]));
}
export function rankingName(actor,names){
 const alias=actor.slice(0,8),nickname=names.get(actor);
 return nickname ? nickname+' · '+alias : '贡献者 '+alias;
}
export function htmlText(value){return value.replace(/[&<>"']/g,c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[c]);}

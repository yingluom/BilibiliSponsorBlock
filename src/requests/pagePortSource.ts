// Viewer-side check: never treat another installation's source claim as proof.
export function pagePortSource(): string | null {
 const node=document.querySelector(".basic-desc-info .desc-info-text") || document.querySelector("#v_desc .desc-info-text");
 if(!node)return null;
 const links=[...(node.textContent||"").matchAll(/https?:\/\/[^\s<>"，。]+/g)].map(m=>m[0]);
 for(const a of Array.from(node.querySelectorAll("a")))links.push(a.href);
 const ids=new Set<string>();
 for(const text of links){try{const u=new URL(text);const h=u.hostname.toLowerCase();const id=h==="youtu.be"?u.pathname.slice(1):["www.youtube.com","youtube.com","m.youtube.com"].includes(h)?(u.pathname==="/watch"?u.searchParams.get("v"):u.pathname.match(/^\/(?:shorts|embed)\/([\w-]{11})$/)?.[1]):null;
 if(id&&/^[\w-]{11}$/.test(id))ids.add(id);}catch{/* not a video link */}}
 return ids.size===1?[...ids][0]:null;
}

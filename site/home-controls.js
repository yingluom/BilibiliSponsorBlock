import "./theme.js";
async function fillTotals(){
    const response=await fetch("https://bili-community-segments-pilot-20261205.young-heart-7bbd.workers.dev/community/api/overview",{credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(8000)});
    if(!response.ok)throw Error();
    const {totals}=await response.json();
    const values=[totals.segments,totals.contributors,totals.skips,totals.savedMs/60000];
    if(!values.every(n=>Number.isFinite(n)&&n>=0))throw Error();
    const fmt=new Intl.NumberFormat(document.documentElement.lang,{maximumFractionDigits:1});
    document.querySelectorAll("#overview dd").forEach((e,i)=>e.textContent=fmt.format(values[i]));
}
void fillTotals().catch(()=>{
    const status=document.querySelector("#overview [role=status]");
    if(status)status.hidden=false;
});

function selectDownload() {
    const link=document.querySelector("#browser-download");
    if(!link)return;
    const ua=navigator.userAgent;
    if (/Firefox\//.test(ua)) {
        link.href=link.dataset.firefoxStore;
        link.textContent=link.dataset.firefox;
    } else if (/Edg\//.test(ua)&&!/Android|Mobile/.test(ua)) {
        link.href=link.dataset.store;
        link.textContent=link.dataset.edge;
    } else if (/Chrome\//.test(ua)&&!/Edg|OPR|Android|Mobile/.test(ua)) {
        link.href=link.dataset.store;
        link.textContent=link.dataset.chrome;
    } else {
        link.href="/k";
        link.textContent=link.dataset.other;
    }
}
selectDownload();

function initPlayerDemo(){
    const demo=document.querySelector("#player-demo");
    if(!demo)return;
    const playhead=demo.querySelector("#demo-playhead");
    const timeEl=demo.querySelector("#demo-time");
    const statusEl=demo.querySelector("#demo-status");
    const toastCat=demo.querySelector("#demo-toast-cat");
    const toastMsg=demo.querySelector("#demo-toast-msg");
    const undoBtn=demo.querySelector("#demo-undo");
    const replayBtn=demo.querySelector("#demo-replay");
    const pills=[...demo.querySelectorAll(".demo-pills button")];
    const fmt=s=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(Math.floor(s%60)).padStart(2,"0")}`;
    let active={id:"sponsor",start:24,end:52,label:"赞助/恰饭",color:"#00d400"},undone=false;
    const render=(sec,label,color,isUndo)=>{
        playhead.style.left=`${Math.max(0,Math.min(100,(sec/120)*100)).toFixed(2)}%`;
        timeEl.textContent=`${fmt(sec)} / 02:00`;
        toastCat.textContent=label.split("·")[0].trim();
        toastCat.style.color=color;
        if(isUndo){
            statusEl.textContent=`${toastCat.textContent} · ${fmt(active.start)} → ${fmt(active.end)}`;
            toastMsg.textContent=`${fmt(active.start)}`;
        }else{
            const saved=Math.max(1,Math.round(active.end-active.start));
            statusEl.textContent=`${toastCat.textContent} · -${saved}s (${fmt(active.start)} → ${fmt(active.end)})`;
            toastMsg.textContent=`-${saved}s`;
        }
        pills.forEach(b=>b.classList.toggle("active",b.dataset.seg===active.id));
    };
    const trigger=(el)=>{
        active={id:el.dataset.seg,start:Number(el.dataset.start),end:Number(el.dataset.end),label:el.dataset.label,color:el.dataset.color};
        undone=false;
        render(active.end,active.label,active.color,false);
    };
    demo.querySelectorAll("[data-seg]").forEach(el=>el.addEventListener("click",()=>trigger(el)));
    if(undoBtn){
        undoBtn.addEventListener("click",()=>{
            undone=!undone;
            render(undone?active.start:active.end,active.label,active.color,undone);
        });
    }
    if(replayBtn){
        replayBtn.addEventListener("click",()=>{
            const def=pills[1]||pills[0];
            if(def)trigger(def);
        });
    }
}
initPlayerDemo();

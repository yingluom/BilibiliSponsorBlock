export default `
:root{
  color-scheme:light dark;
  --paper:#ffffff;--surface:#f8fafc;--card:#ffffff;--ink:#0f172a;--muted:#475569;
  --line:#e2e8f0;--brand:#0284c7;--brand-soft:#e0f2fe;--cta-bg:#0f172a;--cta-ink:#ffffff;
  --hero-grid:rgba(15,23,42,.038);--focus:#0284c7;--soft:#f1f5f9;
  --shadow:0 1px 2px rgba(15,23,42,.04),0 8px 24px rgba(15,23,42,.04);
}
@media(prefers-color-scheme:dark){
  :root{
    --paper:#0b0f14;--surface:#111821;--card:#131b26;--ink:#f1f5f9;--muted:#94a3b8;
    --line:#1f2937;--brand:#38bdf8;--brand-soft:rgba(56,189,248,.14);--cta-bg:#f8fafc;--cta-ink:#0f172a;
    --hero-grid:rgba(255,255,255,.032);--focus:#38bdf8;--soft:#18222f;--shadow:0 2px 16px rgba(0,0,0,.32);
  }
}
:root[data-theme="light"]{
  color-scheme:light;
  --paper:#ffffff;--surface:#f8fafc;--card:#ffffff;--ink:#0f172a;--muted:#475569;
  --line:#e2e8f0;--brand:#0284c7;--brand-soft:#e0f2fe;--cta-bg:#0f172a;--cta-ink:#ffffff;
  --hero-grid:rgba(15,23,42,.038);--focus:#0284c7;--soft:#f1f5f9;
  --shadow:0 1px 2px rgba(15,23,42,.04),0 8px 24px rgba(15,23,42,.04);
}
:root[data-theme="dark"]{
  color-scheme:dark;
  --paper:#0b0f14;--surface:#111821;--card:#131b26;--ink:#f1f5f9;--muted:#94a3b8;
  --line:#1f2937;--brand:#38bdf8;--brand-soft:rgba(56,189,248,.14);--cta-bg:#f8fafc;--cta-ink:#0f172a;
  --hero-grid:rgba(255,255,255,.032);--focus:#38bdf8;--soft:#18222f;--shadow:0 2px 16px rgba(0,0,0,.32);
}
*{box-sizing:border-box}
body{
  margin:0 auto;padding:0 clamp(1rem,4vw,2rem) 3rem;max-width:68rem;
  background:var(--paper);color:var(--ink);
  font:15.5px/1.65 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"PingFang SC","Microsoft YaHei",sans-serif;
  -webkit-font-smoothing:antialiased;
}
a{color:var(--brand);text-underline-offset:.22em;transition:opacity .15s ease,border-color .15s ease}
a:hover{opacity:.86}
:is(a,button,summary,select,input):focus-visible{outline:2px solid var(--focus);outline-offset:3px}
nav,footer,.links,.actions{display:flex;flex-wrap:wrap;align-items:center;gap:.45rem .65rem}
nav{
  position:sticky;top:0;z-index:20;
  margin:0 calc(clamp(1rem,4vw,2rem) * -1);padding:.78rem clamp(1rem,4vw,2rem);
  background:color-mix(in srgb,var(--paper) 84%,transparent);
  backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
  border-bottom:1px solid var(--line);font-size:.9rem;
}
nav .brand{display:inline-flex;align-items:center;gap:.5rem;margin-right:auto;color:var(--ink);font-weight:700;text-decoration:none;font-size:.98rem;letter-spacing:-.01em}
nav .brand img{flex:none;border-radius:.45rem}
nav a:not(.brand){padding:.32rem .68rem;border-radius:.55rem;text-decoration:none;color:var(--muted);font-weight:500}
nav a:not(.brand):hover,nav a[aria-current]{background:var(--soft);color:var(--ink);opacity:1}
nav a[aria-current]{font-weight:650}
select,button{font:inherit;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:.55rem;padding:.34rem .68rem;cursor:pointer;transition:border-color .15s ease}
select:hover,button:hover:not(:disabled){border-color:var(--brand)}
nav .languages{position:relative}
nav .languages summary{color:var(--muted);padding:.3rem .55rem;border-radius:.5rem;list-style-position:inside;cursor:pointer}
.languages>div{position:absolute;z-index:30;min-width:max-content;right:0;display:grid;background:var(--card);border:1px solid var(--line);border-radius:.75rem;padding:.35rem;box-shadow:var(--shadow)}
.languages a{padding:.35rem .7rem;border-radius:.45rem;text-decoration:none;color:var(--ink)}
.languages a:hover{background:var(--soft)}

main{padding:1.2rem 0 1.5rem}
.hero{
  position:relative;text-align:center;
  padding:clamp(2rem,5vw,3.4rem) clamp(1rem,3vw,2.5rem) 1.8rem;margin:0 0 1.35rem;
  border-radius:1.4rem;border:1px solid var(--line);overflow:hidden;
  background-color:var(--surface);
  background-image:linear-gradient(to right,var(--hero-grid) 1px,transparent 1px),linear-gradient(to bottom,var(--hero-grid) 1px,transparent 1px);
  background-size:42px 42px;
}
.hero small{
  display:inline-flex;align-items:center;gap:.4rem;
  padding:.24rem .82rem;border-radius:999px;border:1px solid var(--line);
  background:var(--card);font-size:.82rem;font-weight:600;color:var(--muted);
}
h1,h2,h3{line-height:1.22;overflow-wrap:anywhere;letter-spacing:-.025em}
h1{font-size:clamp(2.05rem,5vw,3.25rem);max-width:18ch;margin:.48em auto .32em;font-weight:800;white-space:pre-line}
.lead{font-size:clamp(.98rem,1.8vw,1.1rem);max-width:52ch;margin:0 auto 1.35rem;color:var(--muted)}
.hero .actions{justify-content:center;gap:.65rem}
.actions a{display:inline-flex;align-items:center;gap:.4rem;padding:.64rem 1.25rem;border-radius:.65rem;font-weight:650;font-size:.94rem;text-decoration:none;transition:transform .14s ease,opacity .15s ease,border-color .15s ease}
.actions a:hover{transform:translateY(-1px);opacity:.95}
.actions .download{color:var(--cta-ink);background:var(--cta-bg)}
.actions .trial{background:var(--card);border:1px solid var(--line);color:var(--ink)}
.actions .trial:hover{border-color:var(--brand)}
.platform-pills{display:flex;flex-wrap:wrap;justify-content:center;gap:.45rem;margin-top:1.15rem}
.platform-pills span{font-size:.78rem;font-weight:550;color:var(--muted);background:var(--card);border:1px solid var(--line);border-radius:999px;padding:.18rem .68rem}

/* Interactive Player Mockup */
.player-showcase{
  background:#0d1218;color:#e2e8f0;border:1px solid color-mix(in srgb,var(--line) 65%,#1e293b);
  border-radius:1.15rem;overflow:hidden;box-shadow:0 18px 48px rgba(2,6,23,.22);
  margin:0 0 2.5rem;
}
.player-chrome{
  display:flex;align-items:center;justify-content:space-between;gap:.75rem;
  padding:.62rem .95rem;background:#111823;border-bottom:1px solid rgba(255,255,255,.07);font-size:.8rem;color:#94a3b8;
}
.chrome-dots{display:inline-flex;gap:.36rem;align-items:center}
.chrome-dots i{display:block;width:9px;height:9px;border-radius:999px;background:rgba(255,255,255,.18)}
.player-chrome button{
  background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);color:#e2e8f0;
  border-radius:.45rem;padding:.18rem .58rem;font-size:.76rem;
}
.player-chrome button:hover{border-color:#38bdf8;color:#fff}
.player-stage{
  position:relative;padding:1.15rem 1.15rem 1rem;
  background:radial-gradient(circle at 22% 24%,rgba(56,189,248,.14),transparent 46%),radial-gradient(circle at 80% 78%,rgba(2,132,199,.12),transparent 48%),linear-gradient(180deg,#0f1621 0%,#0b1017 100%);
}
.player-stage-top{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;min-height:36px;margin-bottom:1.15rem}
.demo-status{font-size:.86rem;font-weight:600;color:#e2e8f0;display:inline-flex;align-items:center;gap:.45rem}
.demo-status::before{content:"";width:7px;height:7px;border-radius:999px;background:#38bdf8;box-shadow:0 0 0 3px rgba(56,189,248,.22)}
.demo-toast{
  display:inline-flex;align-items:center;gap:.55rem;padding:.34rem .45rem .34rem .7rem;
  border-radius:999px;background:rgba(17,24,39,.88);border:1px solid rgba(174,228,210,.26);
  font-size:.8rem;color:#f1f5f9;box-shadow:0 8px 20px rgba(0,0,0,.35);
}
.demo-toast strong{color:#4ade80;font-weight:650}
.demo-toast button{
  padding:.15rem .58rem;border-radius:999px;background:rgba(168,223,206,.16);
  border:1px solid rgba(168,223,206,.32);color:#ecfdf5;font-size:.74rem;font-weight:600;
}
.demo-toast button:hover{background:rgba(168,223,206,.28);border-color:rgba(168,223,206,.55)}
.demo-timeline{
  position:relative;height:8px;border-radius:999px;background:rgba(255,255,255,.15);
  cursor:pointer;margin:.45rem 0 .85rem;
}
.demo-seg{position:absolute;top:0;bottom:0;border-radius:999px;opacity:.88;transition:opacity .15s ease,transform .15s ease}
.demo-seg:hover{opacity:1;transform:scaleY(1.25)}
.demo-playhead{
  position:absolute;top:50%;width:14px;height:14px;border-radius:999px;background:#fff;
  border:3px solid #38bdf8;transform:translate(-50%,-50%);box-shadow:0 0 0 4px rgba(56,189,248,.25);
  transition:left .28s cubic-bezier(.22,1,.36,1);pointer-events:none;
}
.player-stage-bottom{display:flex;align-items:center;justify-content:space-between;gap:.75rem;flex-wrap:wrap}
.demo-time{font-variant-numeric:tabular-nums;font-size:.82rem;color:#cbd5e1;font-weight:600}
.demo-pills{display:flex;flex-wrap:wrap;gap:.4rem}
.demo-pills button{
  display:inline-flex;align-items:center;gap:.35rem;padding:.2rem .62rem;border-radius:999px;
  background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);color:#cbd5e1;font-size:.76rem;
}
.demo-pills button i{display:block;width:7px;height:7px;border-radius:999px}
.demo-pills button.active,.demo-pills button:hover{background:rgba(56,189,248,.16);border-color:rgba(56,189,248,.5);color:#fff}

.player-stats{
  background:#101620;border-top:1px solid rgba(255,255,255,.08);padding:.9rem 1.15rem;
}
.player-stats dl{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.75rem;margin:0}
.player-stats dl>div{padding:.2rem .4rem;background:transparent;border:none;box-shadow:none}
.player-stats dt{font-size:.76rem;color:#94a3b8;margin:0}
.player-stats dd{margin:.15rem 0 0;font-size:clamp(1.15rem,2.6vw,1.45rem);font-weight:750;color:#f8fafc;font-variant-numeric:tabular-nums}
.player-stats [role=status]{margin:.5rem 0 0;font-size:.8rem;color:#94a3b8}

main>section{margin:2.2rem 0}
.sec-head{margin:0 0 1rem}
.sec-head h2{font-size:clamp(1.25rem,2.6vw,1.55rem);margin:0 0 .25rem}
.sec-head p{margin:0;color:var(--muted);font-size:.95rem}

.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,17rem),1fr));gap:.95rem}
#install .grid,#community-hub .grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.features-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.95rem}
.panel,#demo,#support{
  background:var(--card);border:1px solid var(--line);border-radius:1rem;padding:1.15rem 1.25rem;box-shadow:var(--shadow);
}
.panel h3{font-size:1rem;margin:0 0 .35rem}
.panel p,#demo p,#support p{margin:.35rem 0 0;color:var(--muted);font-size:.92rem}
.panel>a,#support>a{display:inline-block;margin-top:.7rem;font-weight:600;font-size:.92rem;text-decoration:none}
.panel>a:hover,#support>a:hover{text-decoration:underline}
.feat-icon{
  width:34px;height:34px;border-radius:.6rem;display:inline-flex;align-items:center;justify-content:center;
  background:var(--brand-soft);color:var(--brand);margin-bottom:.75rem;
}
.feat-icon svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}

.demo-preview{margin-top:.85rem}
.demo-preview summary{cursor:pointer;color:var(--brand);font-weight:600;font-size:.92rem}
.demo-preview video{display:block;width:100%;max-width:52rem;margin:.85rem auto 0;border-radius:.85rem;background:#111;border:1px solid var(--line)}
#install .install-note{margin-top:.75rem;font-size:.9rem}
.credits,footer{border-top:1px solid var(--line);padding-top:1.15rem}
footer{font-size:.88rem;color:var(--muted)}
footer a{color:var(--muted);text-decoration:none}
footer a:hover{color:var(--ink)}

/* Subpages (/c/, /n/, /u/) compatibility */
#overview:not(.player-stats) dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(8.5rem,1fr));gap:.9rem}
#overview:not(.player-stats) dd{margin:.2rem 0 0;font-size:clamp(1.2rem,4vw,1.65rem);font-weight:700;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
#overview:not(.player-stats) dt{color:var(--muted);font-size:.9rem}
#overview:not(.player-stats) dl div{padding:1.05rem 1.15rem;border:1px solid var(--line);border-radius:.9rem;background:var(--card);box-shadow:var(--shadow)}
.skip{position:absolute;left:-999em}.skip:focus{position:static}
.service{max-width:48rem;margin:auto}.service h1{font-size:clamp(1.85rem,4vw,2.65rem);margin-left:0}.service h2{margin-top:1.8rem}
.service ul{padding:0;list-style:none;border:1px solid var(--line);border-radius:1rem;background:var(--card);overflow:hidden;box-shadow:var(--shadow)}
.service li{display:flex;justify-content:space-between;gap:1em;padding:.95em 1.15em;align-items:center}.service li+li{border-top:1px solid var(--line)}
.service output{font-variant-numeric:tabular-nums;font-weight:600;padding:.2rem .65rem;border-radius:999px;background:var(--soft)}.service output[data-ok="true"]{color:var(--brand)}.service output[data-ok="false"]{font-weight:700;color:#dc2626;background:color-mix(in srgb,#dc2626 12%,var(--card))}

@media(max-width:780px){
  .features-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:640px){
  #install .grid,#community-hub .grid,.features-grid{grid-template-columns:1fr}
  .player-stats dl{grid-template-columns:repeat(2,minmax(0,1fr))}
  nav .brand{flex-basis:100%}
}
@media(prefers-reduced-motion:reduce){*{transition:none !important}}
`;

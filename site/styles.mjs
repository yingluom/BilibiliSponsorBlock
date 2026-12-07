export default `
:root{color-scheme:light dark;--paper:#f6f8fc;--surface:#fff;--ink:#18253a;--muted:#4a5a70;--line:#dce4f1;--brand:#174aa6;--hero:#edf4ff;--focus:#175cd3}
*{box-sizing:border-box}
body{margin:0 auto;padding:0 clamp(1rem,4vw,2.5rem) 2.5rem;max-width:64rem;background:var(--paper);color:var(--ink);font:16px/1.65 system-ui,sans-serif}
a{color:var(--brand);text-underline-offset:.22em}
a:focus-visible{outline:2px solid var(--focus);outline-offset:4px}
nav,footer,.links,.actions{display:flex;flex-wrap:wrap;align-items:center;gap:.55rem 1rem}
nav{padding:1rem 0;border-bottom:1px solid var(--line);font-size:.9rem}
nav a[aria-current]{font-weight:700;text-decoration:none}
nav .brand{display:inline-flex;align-items:center;gap:.45rem;flex:1 1 auto;color:var(--ink);font-weight:700;text-decoration:none}
nav .brand img{flex:none}
main{padding:1.5rem 0 1rem}
.hero{background:var(--hero);border:1px solid var(--line);border-radius:1.5rem;padding:clamp(1.25rem,5vw,3rem);margin:0 0 1.75rem}
h1,h2,h3{line-height:1.24;overflow-wrap:anywhere}
h1{text-wrap:balance;font-size:clamp(2rem,5vw,3.6rem);max-width:24ch;letter-spacing:-.032em;margin:.35em 0}
h2{font-size:1.22rem;margin:0 0 .65rem}
h3{font-size:1rem;margin:0 0 .35rem}
p{margin:.45rem 0;color:var(--muted);overflow-wrap:anywhere}
.hero small{font-weight:650;color:var(--muted)}
.lead{font-size:clamp(1rem,2vw,1.15rem);max-width:55ch;margin:.55rem 0 1.15rem}
.actions a{padding:.55rem .9rem;border-radius:.65rem;font-weight:650}
.actions .download{color:white;background:#194da7;text-decoration:none}
.actions .trial{background:var(--surface);border:1px solid var(--line);text-decoration:none}
main>section{margin:1.45rem 0}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:.75rem}
.panel,#demo,#support{background:var(--surface);border:1px solid var(--line);border-radius:.85rem;padding:1rem 1.1rem}
.panel p,#demo p,#support p{margin-bottom:0}
.credits,footer{border-top:1px solid var(--line);padding-top:1rem}
.demo-preview summary{cursor:pointer;color:var(--brand);font-weight:600}.demo-preview video{display:block;width:100%;max-width:52rem;margin:.8rem auto;border-radius:.7rem;background:#111}footer{font-size:.9rem}
@media(max-width:480px){nav .brand{flex-basis:100%}.actions{gap:.5rem}.hero{border-radius:1rem}}
@media(prefers-color-scheme:dark){:root{--paper:#151a24;--surface:#1d2635;--ink:#edf2fb;--muted:#bac8db;--line:#344156;--brand:#aaccff;--hero:#1a2a45;--focus:#b9d5ff}}
:root[data-theme="light"]{color-scheme:light;--paper:#f6f8fc;--surface:#fff;--ink:#18253a;--muted:#4a5a70;--line:#dce4f1;--brand:#174aa6;--hero:#edf4ff;--focus:#175cd3}
:root[data-theme="dark"]{color-scheme:dark;--paper:#151a24;--surface:#1d2635;--ink:#edf2fb;--muted:#bac8db;--line:#344156;--brand:#aaccff;--hero:#1a2a45;--focus:#b9d5ff}
.skip{position:absolute;left:-999em}.skip:focus{position:static}#overview dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(8rem,1fr));gap:1rem}#overview dd{margin:0;font-size:1.5rem;font-weight:650}#overview dl div{padding:1rem;border:1px solid var(--line);border-radius:.75rem;background:var(--surface)}#overview dd{font-variant-numeric:tabular-nums}select{font:inherit;color:inherit;background:var(--surface)}
`;


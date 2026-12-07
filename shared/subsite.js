/* GCSEasy subject mini-site framework.
   Subsite.start({id, name, short, base:"/maths", tagline, nav:[[path,label,icon]], bottom:[...paths], route(path)->{title, html, wide?, after?}})
   Pages live at real addresses under base (e.g. /maths/topics/surds). Links with data-ss are handled without a full reload. */
window.Subsite=(function(){
let cfg=null;
const ICONS={
 home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
 pencil:'<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
 sigma:'<path d="M18 5H6l7 7-7 7h12"/>',
 cards:'<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 012 2v12"/>',
 exam:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
 swap:'<path d="M7 7h13l-4-4M17 17H4l4 4"/>'};
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]||""}</svg>`;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function rel(){let p=location.pathname;if(p.startsWith(cfg.base))p=p.slice(cfg.base.length);p=p.replace(/^\/+|\/+$/g,"");return p}
function href(p){return cfg.base+"/"+(p||"")}
function shell(){
  document.body.classList.add("ss");
  const rail=document.createElement("aside");rail.className="ssrail";rail.setAttribute("aria-label",cfg.name);
  rail.innerHTML=`<a class="ssbrand" href="${href("")}" data-ss><span class="sq">${esc(cfg.short)}</span><span><b>${esc(cfg.name)}</b><small>${esc(cfg.tagline||"")}</small></span></a>
   <nav>${cfg.nav.map(([p,l,ic])=>`<a href="${href(p)}" data-ss data-p="${p}">${icon(ic)}<span>${l}</span></a>`).join("")}</nav>
   <div class="sslocal" id="sslocal"></div>
   <div class="ssrailfoot"><button type="button" data-switch>${icon("swap")}Switch subject</button><a href="/">${icon("home")}All of GCSEasy</a></div>`;
  document.body.prepend(rail);
  const bar=document.createElement("header");bar.className="ssbar";
  bar.innerHTML=`<div class="in"><a class="ssmob" href="${href("")}" data-ss><span class="sq">${esc(cfg.short)}</span><b>${esc(cfg.name)}</b></a><div class="crumb" id="sscrumb"></div>
   <nav class="sitenav" aria-label="App"><button type="button" class="ssswitch" data-switch>Subjects</button><button class="themebtn" type="button" data-theme-toggle><i></i></button></nav></div>`;
  rail.after(bar);
  const main=document.createElement("main");main.className="ssmain";main.id="ssmain";bar.after(main);
  const bot=document.createElement("nav");bot.className="botnav ssbot";bot.setAttribute("aria-label",cfg.name);
  bot.innerHTML=cfg.nav.filter(n=>!cfg.bottom||cfg.bottom.includes(n[0])).slice(0,5).map(([p,l,ic])=>`<a href="${href(p)}" data-ss data-p="${p}">${icon(ic)}<span>${l}</span></a>`).join("");
  document.body.appendChild(bot);
  document.querySelectorAll("[data-switch]").forEach(b=>b.onclick=openSwitch);
  document.addEventListener("click",e=>{const a=e.target.closest("a[data-ss]");if(!a||e.metaKey||e.ctrlKey||e.shiftKey||a.target==="_blank")return;
    const u=new URL(a.href,location.href);if(u.origin!==location.origin||!u.pathname.startsWith(cfg.base))return;e.preventDefault();go(u.pathname+u.search+u.hash)});
  addEventListener("popstate",()=>render(true));
}
function go(url,replace){if(replace)history.replaceState({},"",url);else history.pushState({},"",url);render()}
function render(fromPop){
  const p=rel(),main=document.getElementById("ssmain");
  let out;try{out=cfg.route(p,new URLSearchParams(location.search))}catch(e){console.error(e);out={title:"Something went wrong",html:`<h1>Something went wrong</h1><p class="sslead">Try going back to the <a class="lnk" href="${href("")}" data-ss>${esc(cfg.name)} home page</a>.</p>`}}
  if(!out)out={title:"Page not found",html:`<h1>Page not found</h1><p class="sslead">That page doesn't exist. Go to the <a class="lnk" href="${href("")}" data-ss>${esc(cfg.name)} home page</a>.</p>`};
  main.className="ssmain";main.innerHTML=out.html;
  document.title=(out.title?out.title+" · ":"")+cfg.name+" · GCSEasy";
  const sec=p.split("/")[0];
  document.getElementById("sslocal").innerHTML=out.rail||"";
  document.getElementById("sscrumb").innerHTML=out.crumb||(out.title?`<a href="${href("")}" data-ss>${esc(cfg.name)}</a> › <b>${esc(out.title)}</b>`:`<b>${esc(cfg.name)}</b>`);
  document.querySelectorAll(".ssrail nav a,.ssbot a").forEach(a=>{const on=a.dataset.p===sec||(a.dataset.p===""&&sec==="");if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  if(!fromPop||!location.hash)window.scrollTo(0,0);
  if(location.hash){const t=document.getElementById(location.hash.slice(1));if(t)setTimeout(()=>t.scrollIntoView(),30)}
  if(out.after)out.after(main);
  if(window.GCSEasy&&GCSEasy.ev)try{GCSEasy.ev("view",cfg.id)}catch(e){}
  const h=main.querySelector("h1");if(h&&!fromPop){h.setAttribute("tabindex","-1");}
}
function openSwitch(){let sh=document.getElementById("sssheet");
  if(!sh){sh=document.createElement("div");sh.id="sssheet";sh.className="sssheet";sh.hidden=true;document.body.appendChild(sh);
    sh.addEventListener("click",e=>{if(e.target===sh||e.target.closest(".x"))sh.hidden=true});
    document.addEventListener("keydown",e=>{if(e.key==="Escape")sh.hidden=true})}
  const subs=((window.GCSEasy&&GCSEasy.SUBJECTS)||[]).filter(s=>s.live&&s.id!=="combined-science");
  const col=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim()||"#555";
  sh.innerHTML=`<div class="pan" role="dialog" aria-modal="true" aria-label="Switch subject"><button class="x" type="button" aria-label="Close">✕</button><h2>Switch subject</h2><p>Your progress and account stay the same.</p>
   <ul>${subs.map(s=>`<li><a href="${s.href.startsWith("/")?s.href:"/"+s.href}" class="${s.id===cfg.id?"cur":""}"><span class="sq" style="background:${col(s.c||"--accent")}">${esc(s.code||s.name.slice(0,2))}</span><span><b>${esc(s.name)}</b><small>${esc(s.board||"")}</small></span></a></li>`).join("")}</ul>
   <a class="all" href="/">All of GCSEasy</a></div>`;
  sh.hidden=false;const f=sh.querySelector("a");if(f)f.focus()}
function start(c){cfg=c;shell();render()}
return {start,go,href,esc,rel,render};
})();

/* GCSEasy subject mini-site skin for the notes-based subjects.
   Keeps every existing panel, engine and piece of content, and lays the page out like the Maths mini-site:
   subject sidebar on PC, bottom bar on phones, and its own page address for home, every tab and every topic. */
(function(){
const PAL={
 biology:["#2E7A34","#1D4D22","#E3F0E3","#7CCB82"],chemistry:["#B4461B","#6B2A10","#F6E6DE","#F0A07C"],physics:["#2346A0","#172C63","#E3E9F6","#93AAEE"],
 geography:["#2D6A4F","#1B4332","#E2EFE8","#7FC8A3"],citizenship:["#5B3E96","#362459","#ECE7F5","#B9A3EC"],french:["#1C6E8C","#11455A","#E0EEF3","#7FC4DE"],
 drama:["#7A2E3B","#4A1A24","#F4E7E9","#E59AA6"],"english-language":["#9B2C5E","#5E1A39","#F6E4EC","#EE9CC1"],"english-literature":["#7A5A14","#463209","#F3ECDD","#D9B865"]};
const DESC={cards:"Flashcards for every topic",exam:"Exam-style questions with mark schemes","exam-qs":"Exam-style questions with mark schemes",practicals:"Every required practical, step by step",technique:"How to answer each type of question",
 recap:"A quick recap of what you've covered",lessons:"Short guided lessons with diagrams",cases:"Case studies with the facts to learn","exam-guide":"What each question wants and how to answer it",
 "answer-frames":"Writing frames for every question",listen:"Listening practice",dictation:"Dictation practice","role-play":"Role-play practice","read-aloud":"Read-aloud practice",vocab:"Vocabulary flashcards","vocab-test":"Test your vocabulary",
 conversation:"Conversation answers to learn","paper-guide":"Every question, its marks and timing",structures:"Grade 9 answer structures with examples","writing-q5":"Plan and write Question 5","cards-and-quiz":"Cards and a quiz on the key terms",
 toolkit:"Techniques and terms to use",quotes:"Key quotes for every text","best-quotes":"The most useful quotes","quote-test":"Test yourself on quotes","grade-9-ideas":"Big ideas for top-band essays",context:"Context for each text"};
const ICO={home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',list:'<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
 cards:'<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 012 2v12"/>',exam:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
 more:'<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',swap:'<path d="M7 7h13l-4-4M17 17H4l4 4"/>',flask:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3"/>',
 book:'<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 19V5"/>',play:'<path d="M7 5l12 7-12 7z"/>',pen:'<path d="M4 20l4-1 11-11-3-3L5 16z"/>',map:'<path d="M9 4l-6 2v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
 star:'<path d="M12 3l2.7 5.6 6.3.9-4.5 4.4 1 6.1L12 17l-5.5 3 1-6.1L3 9.5l6.3-.9z"/>',repeat:'<path d="M4 12a8 8 0 0114-5l2-2v6h-6l2-2a5 5 0 10.5 6"/>'};
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ICO[k]||ICO.list}</svg>`;
const iconFor=s=>({cards:"cards",vocab:"cards","cards-and-quiz":"cards",exam:"exam","exam-qs":"exam","exam-guide":"book","paper-guide":"book",practicals:"flask",lessons:"play",recap:"repeat",cases:"map",technique:"pen",structures:"pen","answer-frames":"pen","writing-q5":"pen","grade-9-ideas":"star"}[s]||"list");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const slugify=t=>t.toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");

const C=window.__STUDY||null;
const file=(location.pathname.split("/").filter(Boolean)[0]||"").replace(/\.html$/,"");
const SUBJ=((window.GCSEasy&&GCSEasy.SUBJECTS)||[]).find(s=>s.id===(C&&C.id)||s.id===file)||{id:(C&&C.id)||file,name:document.title.split("·")[0].trim(),code:"",board:""};
const ID=SUBJ.id,BASE="/"+ID,pal=PAL[ID]||PAL.biology;
const st=document.createElement("style");
st.textContent=`:root{--ss:${pal[0]};--ss-deep:${pal[1]};--ss-deep2:color-mix(in srgb,${pal[1]} 82%,#fff);--ss-soft:${pal[2]};--ss-ink:${pal[1]}}
:root[data-theme="dark"]{--ss:${pal[3]};--ss-deep:color-mix(in srgb,${pal[1]} 55%,#0b0d10);--ss-deep2:color-mix(in srgb,${pal[1]} 70%,#1c1f25);--ss-soft:color-mix(in srgb,${pal[3]} 14%,#15171b);--ss-ink:${pal[3]}}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--ss:${pal[3]};--ss-deep:color-mix(in srgb,${pal[1]} 55%,#0b0d10);--ss-deep2:color-mix(in srgb,${pal[1]} 70%,#1c1f25);--ss-soft:color-mix(in srgb,${pal[3]} 14%,#15171b);--ss-ink:${pal[3]}}}`;
document.head.appendChild(st);
document.body.classList.add("ss","skin");

/* ---- collect what the page has ---- */
const wrap=document.querySelector(".wrap");
const tabsNav=wrap&&wrap.querySelector("nav.tabs");
const TABS=tabsNav?[...tabsNav.querySelectorAll("button[data-p]")].map(b=>{const label=b.textContent.trim();const isRev=b.dataset.p==="rev";
  return {p:b.dataset.p,btn:b,label:isRev?(label==="Revise"?"Topics":label):label,slug:isRev?"topics":slugify(label)}}):[];
const revPanel=document.getElementById("p-rev");
const SECS=revPanel?[...revPanel.querySelectorAll("section.topic[id]")].filter(s=>s.querySelector(".th")):[];
const secTitle=s=>((s.querySelector(".th h2")||{}).textContent||s.id).trim();
const GROUPS=(C&&C.groups&&C.groups.length?C.groups.map(([g,ids])=>[g,ids.map(i=>document.getElementById(i)).filter(x=>x&&SECS.includes(x))]):[["Topics",SECS]]).filter(g=>g[1].length);
const VIS=SECS.filter(s=>getComputedStyle(s).display!=="none"&&!s.hidden);const visibleSecs=()=>VIS;
const doneKey=(C&&C.key?C.key:"x")+"-done";
const done=()=>{try{return JSON.parse(localStorage.getItem(doneKey)||"{}")||{}}catch(e){return {}}};
const stats=()=>{try{return ((GCSEasy.topicStats&&GCSEasy.topicStats())||{})[ID]||{}}catch(e){return {}}};

/* ---- build the shell ---- */
const old=document.querySelector("header.sitebar");if(old)old.remove();
const crumbs=wrap&&wrap.querySelector(".crumbs");if(crumbs)crumbs.remove();
const top=wrap&&wrap.querySelector("header.top");if(top)top.hidden=true;
const hold=document.createElement("div");hold.hidden=true;hold.id="sshold";document.body.appendChild(hold);
if(tabsNav)hold.appendChild(tabsNav);
const psw=wrap&&wrap.querySelector(".papersw");
const NAV=[{slug:"",label:"Home",ic:"home"},...TABS.map(t=>({slug:t.slug,label:t.label,ic:t.slug==="topics"?"list":iconFor(t.slug)}))];
const href=s=>BASE+"/"+(s||"");
const rail=document.createElement("aside");rail.className="ssrail";
rail.innerHTML=`<a class="ssbrand" href="${href("")}" data-ss><span class="sq">${esc(SUBJ.code||SUBJ.name.slice(0,2))}</span><span><b>${esc(SUBJ.name)}</b><small>${esc((SUBJ.board||"").split("·").slice(0,2).join("·"))}</small></span></a>
 <nav>${NAV.map(n=>`<a href="${href(n.slug)}" data-ss data-s="${n.slug}">${icon(n.ic)}<span>${esc(n.label)}</span></a>`).join("")}</nav><div class="sslocal" id="sslocal"></div>
 <div class="ssrailfoot"><button type="button" data-switch>${icon("swap")}Switch subject</button><a href="/">${icon("home")}All of GCSEasy</a></div>`;
const bar=document.createElement("header");bar.className="ssbar";
bar.innerHTML=`<div class="in"><a class="ssmob" href="${href("")}" data-ss><span class="sq">${esc(SUBJ.code||SUBJ.name.slice(0,2))}</span><b>${esc(SUBJ.name)}</b></a><div class="crumb" id="sscrumb"></div>
 <nav class="sitenav" aria-label="App"><button type="button" class="ssswitch" data-switch>Subjects</button><button class="themebtn" type="button" data-theme-toggle><i></i></button></nav></div>`;
const main=document.createElement("main");main.className="ssmain";main.id="ssmain";
document.body.prepend(rail);rail.after(bar);bar.after(main);if(wrap)main.appendChild(wrap);
/* phone bottom bar: Home, Topics (or first tab), Cards, Exam, More */
const pick=k=>NAV.find(n=>n.slug===k);
let bottom=[NAV[0],pick("topics")||NAV[1],pick("cards")||pick("vocab")||pick("cards-and-quiz")||pick("quotes"),pick("exam-qs")||pick("exam")].filter(Boolean);
bottom=[...new Set(bottom)];const moreNeeded=NAV.length>bottom.length;
const bot=document.createElement("nav");bot.className="botnav ssbot";
bot.innerHTML=bottom.slice(0,moreNeeded?4:5).map(n=>`<a href="${href(n.slug)}" data-ss data-s="${n.slug}">${icon(n.ic)}<span>${esc(n.label==="Exam Qs"?"Exam":n.label)}</span></a>`).join("")+(moreNeeded?`<a href="#" data-more>${icon("more")}<span>More</span></a>`:"");
bot.style.gridTemplateColumns=`repeat(${Math.min(5,bottom.length+(moreNeeded?1:0))},1fr)`;
document.body.appendChild(bot);
const foot=document.querySelector(".sitefoot");if(foot)foot.hidden=true;

/* generated pages */
const home=document.createElement("div");home.id="p-sshome";home.hidden=true;
const idx=document.createElement("div");idx.id="p-ssidx";idx.hidden=true;
if(wrap){wrap.prepend(idx);wrap.prepend(home)}
/* topic page frame */
let tframe=null;
if(revPanel&&SECS.length){
  tframe=document.createElement("div");tframe.className="sstwrap";tframe.innerHTML=`<div class="sstop"><h1 id="sstt"></h1><div class="ssmeta" id="sstm"></div></div><div class="sstgrid"><div id="ssnotes"></div><aside class="ssaside ssstack" id="ssaside"></aside></div><div id="sspn" style="margin-top:16px"></div>`;
  revPanel.prepend(tframe);
  const notes=tframe.querySelector("#ssnotes");SECS.forEach(s=>notes.appendChild(s));
}

/* ---- views ---- */
function progressHTML(list){const n=list.length||1,d=done(),S=stats();const g=list.filter(s=>d[s.id]).length;
  const quizzed=list.filter(s=>S[s.id]&&(S[s.id].h||[]).length).length;
  return {g,n:list.length,quizzed,bar:`<div class="ssprog"><i class="g" style="width:${g/n*100}%"></i></div>`}}
const mdot=s=>{const r=stats()[s.id];if(!r||!(r.h||[]).length)return "u";const h=r.h,m=(h.reduce((a,b)=>a+b,0)+1)/(h.length+2);return m>=.8?"g":m>=.55?"o":"r"};
const tlist=list=>`<ul class="sstl">${list.map(s=>`<li><a href="${href("topics/"+s.id.toLowerCase())}" data-ss><span class="dot ${mdot(s)}"></span><span class="nm">${esc(secTitle(s))}</span>${done()[s.id]?`<span class="gr">Revised ✓</span>`:""}</a></li>`).join("")}</ul>`;
const area=(g,list,limit)=>{const p=progressHTML(list),sh=limit?list.slice(0,limit):list;return `<section class="ssarea"><header><div><h2>${esc(g)}</h2><span>${p.g} of ${p.n} revised</span></div>${p.bar}</header>${tlist(sh)}${limit&&list.length>limit?`<a class="ssmore" href="${href("topics")}" data-ss>All ${list.length} ›</a>`:""}</section>`};
function lastTopic(){try{const id=localStorage.getItem("gcseasy-sslast-"+ID);return id&&SECS.find(s=>s.id===id)}catch(e){return null}}
function renderHome(){
  const vs=visibleSecs(),p=progressHTML(vs),last=lastTopic();
  const tiles=NAV.filter(n=>n.slug&&n.slug!=="topics");
  const lessons=TABS.find(t=>t.slug==="lessons");
  home.innerHTML=`<div class="sshero"><div class="intro"><div><h1>${esc(SUBJ.name)}</h1><p class="sslead">${esc(SUBJ.board||"")}${SUBJ.scope?". "+esc(SUBJ.scope):""}</p></div>
   ${vs.length?(last?`<a class="ssgo" href="${href("topics/"+last.id.toLowerCase())}" data-ss><span><span>Carry on where you left off</span><b>${esc(secTitle(last))}</b></span><span class="arr">Open ›</span></a>`:`<a class="ssgo" href="${href("topics")}" data-ss><span><span>Start here</span><b>Pick a topic to revise</b></span><span class="arr">Topics ›</span></a>`):`<a class="ssgo" href="${href(tiles[0]?tiles[0].slug:"")}" data-ss><span><span>Start here</span><b>${esc(tiles[0]?tiles[0].label:"")}</b></span><span class="arr">Open ›</span></a>`}</div>
   ${vs.length?`<div class="sspanel"><h2>Your progress</h2><div class="ssbig">${p.g}<small>of ${p.n} topics revised</small></div><div style="margin-top:14px">${p.bar}</div><div class="ssstat" style="margin-top:14px"><div><b>${p.quizzed}</b><span>topics quizzed</span></div><div><b>${vs.filter(s=>mdot(s)==="g").length}</b><span>topics strong</span></div></div></div>`:`<div class="sspanel" id="sspsw"><h2>Choose your paper</h2></div>`}</div>
  <div class="ssact">${tiles.map(n=>`<a href="${href(n.slug)}" data-ss><b>${esc(n.label)}</b><span>${esc(DESC[n.slug]||"Open "+n.label.toLowerCase())}</span></a>`).join("")}</div>
  ${vs.length?`<div class="sscols" style="margin-top:10px"><div><div class="sssec-h"><h2>Topics</h2><a href="${href("topics")}" data-ss>See all ›</a></div><div class="ssareas">${GROUPS.map(([g,l])=>{l=l.filter(s=>vs.includes(s));return l.length?area(g,l,8):""}).join("")}</div></div>
   <div class="ssstack" style="margin-top:26px">${psw?`<div class="sspanel" id="sspsw"><h2>Paper</h2></div>`:""}
    <div class="sspanel"><h2>Weakest topics</h2>${(()=>{const w=vs.filter(s=>mdot(s)==="r"||mdot(s)==="o").slice(0,6);return w.length?tlist(w).replace('class="sstl"','class="sstl" style="margin:0 -16px"'):`<p class="sstally" style="margin:0">Quiz yourself on topics and the ones you find hardest will show here.</p>`})()}</div>
    ${lessons?`<div class="sspanel"><h2>Step-by-step lessons</h2><p class="sstally" style="margin:0 0 10px">Short guided lessons with diagrams and checks.</p><a class="btn p" href="${href("lessons")}" data-ss>Open lessons</a></div>`:""}</div></div>`:""}`;
  const ph=home.querySelector("#sspsw");if(ph&&psw)ph.appendChild(psw);
}
function renderIdx(){const vs=visibleSecs();
  idx.innerHTML=`<h1>${esc((TABS.find(t=>t.slug==="topics")||{}).label||"Topics")}</h1><p class="sslead">Open a topic to revise it. Each one starts with the key points, then the full notes.</p><div id="sspsw2" style="margin:14px 0 0"></div>
  <div class="ssareas" style="margin-top:18px">${GROUPS.map(([g,l])=>{l=l.filter(s=>vs.includes(s));return l.length?area(g,l):""}).join("")}</div>`;
  if(psw)idx.querySelector("#sspsw2").appendChild(psw);}
function showTopic(sec){
  SECS.forEach(s=>{const on=s===sec;s.classList.toggle("sscur",on);if(on&&!s.classList.contains("open")){const th=s.querySelector(".th");s.classList.add("open");th&&th.setAttribute("aria-expanded","true")}});
  try{localStorage.setItem("gcseasy-sslast-"+ID,sec.id)}catch(e){}
  tframe.querySelector("#sstt").textContent=secTitle(sec);
  const vs=visibleSecs(),i=vs.indexOf(sec),prev=vs[i-1],next=vs[i+1];
  const grp=(GROUPS.find(([g,l])=>l.includes(sec))||["",[]]);
  const meta=tframe.querySelector("#sstm");meta.innerHTML=(grp[0]&&grp[0]!=="Topics"?`<span>${esc(grp[0])}</span>`:"");
  const db=sec.querySelector(".tdone");if(db)meta.appendChild(db);
  const aside=tframe.querySelector("#ssaside");aside.querySelectorAll(".kp,.lsg,.lsbtn,.tout").forEach(el=>{if(el._from)el._from.prepend(el)});aside.innerHTML="";
  const body=sec.querySelector(".tbody");
  const kp=body&&body.querySelector(":scope>.kp"),lsg=body&&body.querySelector(":scope>.lsg"),lsb=body&&[...body.querySelectorAll(":scope>.lsbtn")],tout=body&&body.querySelector(":scope>.tout");
  [kp,lsg,tout,...(lsb||[])].forEach(el=>{if(el)el._from=body});if(kp){kp.classList.add("sspanel");aside.appendChild(kp)}
  const q=document.createElement("div");q.className="sspanel";q.innerHTML=`<h2>Check yourself</h2><p class="sstally" style="margin:0 0 10px">A quick quiz on this topic. Your score shows how strong it is.</p><button type="button" class="btn p" id="ssquiz">Quiz me on this topic</button>`;aside.appendChild(q);
  q.querySelector("#ssquiz").onclick=()=>{if(window.Study&&Study.quiz)Study.quiz([sec.id])};
  if(lsg){const w=document.createElement("div");w.className="sspanel";w.innerHTML="<h2>Step-by-step lessons</h2>";w.appendChild(lsg);aside.appendChild(w)}
  else if(lsb&&lsb.length){const w=document.createElement("div");w.className="sspanel";w.innerHTML="<h2>Step-by-step lesson</h2>";lsb.forEach(b=>w.appendChild(b));aside.appendChild(w)}
  if(tout){tout.classList.add("sspanel");aside.appendChild(tout)}
  tframe.querySelector("#sspn").innerHTML=`<nav class="sspn" aria-label="Next and previous topic">${prev?`<a href="${href("topics/"+prev.id.toLowerCase())}" data-ss><span>‹ Previous</span>${esc(secTitle(prev))}</a>`:"<span></span>"}${next?`<a class="nx" href="${href("topics/"+next.id.toLowerCase())}" data-ss><span>Next ›</span>${esc(secTitle(next))}</a>`:""}</nav>`;
  document.getElementById("sslocal").innerHTML=`<p>${esc(grp[0]&&grp[0]!=="Topics"?grp[0]:"Topics")}</p>`+(grp[1].length?grp[1]:vs).filter(s=>vs.includes(s)).map(s=>`<a href="${href("topics/"+s.id.toLowerCase())}" data-ss${s===sec?' aria-current="page"':""}><span class="dot ${mdot(s)}"></span>${esc(secTitle(s))}</a>`).join("");
  return secTitle(sec);
}

/* ---- router ---- */
let routing=false;
function panels(){return wrap?[...wrap.querySelectorAll(':scope > div[id^="p-"], :scope .submain > div[id^="p-"]')]:[]}
function showPanel(id){panels().forEach(p=>p.hidden=p.id!==id)}
function render(fromPop){
  routing=true;
  let p=location.pathname.slice(BASE.length).replace(/^\/+|\/+$/g,"");
  const parts=p.split("/");let title="",crumb="";
  document.getElementById("sslocal").innerHTML="";document.body.classList.remove("sstopicpage","ssidxpage");
  if(p===""){renderHome();showPanel("p-sshome")}
  else if(parts[0]==="topics"&&revPanel&&SECS.length){
    const t=TABS.find(x=>x.slug==="topics");if(t)t.btn.click();
    if(parts[1]){const sec=SECS.find(s=>s.id.toLowerCase()===parts[1]);if(sec){showPanel("p-rev");document.body.classList.add("sstopicpage");title=showTopic(sec);
        crumb=`<a href="${href("")}" data-ss>${esc(SUBJ.name)}</a> › <a href="${href("topics")}" data-ss>${esc(t?t.label:"Topics")}</a> › <b>${esc(title)}</b>`}
      else{renderIdx();showPanel("p-ssidx")}}
    else{renderIdx();showPanel("p-ssidx");document.body.classList.add("ssidxpage");title=t?t.label:"Topics"}}
  else{const t=TABS.find(x=>x.slug===parts[0]);if(t){t.btn.click();showPanel("p-"+t.p);title=t.label}else{renderHome();showPanel("p-sshome")}}
  document.title=(title?title+" · ":"")+SUBJ.name+" · GCSEasy";
  document.getElementById("sscrumb").innerHTML=crumb||(title?`<a href="${href("")}" data-ss>${esc(SUBJ.name)}</a> › <b>${esc(title)}</b>`:`<b>${esc(SUBJ.name)}</b>`);
  const sec=p.split("/")[0];
  document.querySelectorAll(".ssrail nav a,.ssbot a[data-s]").forEach(a=>{const on=a.dataset.s===sec;if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  try{localStorage.setItem("gcseasy-last",JSON.stringify({name:SUBJ.name,tab:title||"Home",href:location.pathname+location.search,at:Date.now()}))}catch(e){}
  if(!fromPop)window.scrollTo(0,0);
  routing=false;
}
function go(url){history.pushState({},"",url);render()}
/* links inside the mini-site */
document.addEventListener("click",e=>{const a=e.target.closest("a[data-ss]");if(a&&!(e.metaKey||e.ctrlKey||e.shiftKey)){const u=new URL(a.href,location.href);if(u.pathname.startsWith(BASE)){e.preventDefault();go(u.pathname+u.search+u.hash)}return}
  if(e.target.closest("[data-switch]")){openSwitch();return}
  if(e.target.closest("[data-more]")){e.preventDefault();openMore()}});
addEventListener("popstate",()=>render(true));
/* when the page's own code switches tab or opens a topic, follow it */
TABS.forEach(t=>t.btn.addEventListener("click",()=>{if(routing)return;setTimeout(()=>{if(routing)return;if(t.slug==="topics")return;const want=href(t.slug);if(location.pathname!==want){history.pushState({},"",want);render()}},0)}));
if(SECS.length){const mo=new MutationObserver(ms=>{if(routing)return;for(const m of ms){const s=m.target;if(s.classList.contains("open")&&!s.classList.contains("sscur")){const want=href("topics/"+s.id.toLowerCase());if(location.pathname!==want){history.pushState({},"",want);render()}break}}});
  SECS.forEach(s=>mo.observe(s,{attributes:true,attributeFilter:["class"]}))}

function sheet(title,sub,body){let sh=document.getElementById("sssheet");if(!sh){sh=document.createElement("div");sh.id="sssheet";sh.className="sssheet";document.body.appendChild(sh);
    sh.addEventListener("click",e=>{if(e.target===sh||e.target.closest(".x")||e.target.closest("a"))sh.hidden=true});document.addEventListener("keydown",e=>{if(e.key==="Escape")sh.hidden=true})}
  sh.innerHTML=`<div class="pan" role="dialog" aria-modal="true" aria-label="${esc(title)}"><button class="x" type="button" aria-label="Close">✕</button><h2>${esc(title)}</h2><p>${esc(sub)}</p>${body}</div>`;sh.hidden=false}
function openSwitch(){const subs=((window.GCSEasy&&GCSEasy.SUBJECTS)||[]).filter(s=>s.live&&s.id!=="combined-science");const col=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim()||"#555";
  sheet("Switch subject","Your progress and account stay the same.",`<ul>${subs.map(s=>`<li><a href="${s.href}" class="${s.id===ID?"cur":""}"><span class="sq" style="background:${(PAL[s.id]||[])[0]||col(s.c)}">${esc(s.code)}</span><span><b>${esc(s.name)}</b><small>${esc(s.board||"")}</small></span></a></li>`).join("")}</ul><a class="all" href="/">All of GCSEasy</a>`)}
function openMore(){sheet(SUBJ.name,"Everything in this subject.",`<ul>${NAV.map(n=>`<li><a href="${href(n.slug)}" data-ss><span class="sq" style="background:var(--ss-deep)">${icon(n.ic).replace('<svg','<svg style="width:18px;height:18px;stroke:#fff;fill:none;stroke-width:1.8"')}</span><span><b>${esc(n.label)}</b><small>${esc(DESC[n.slug]||"")}</small></span></a></li>`).join("")}</ul>`)}

/* old hash links (e.g. biology.html#ex) land on the right page */
{const hsh=location.hash.slice(1);const t=TABS.find(x=>x.p===hsh);if(t&&location.pathname.replace(/\/+$/,"")===BASE){history.replaceState({},"",href(t.slug))}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>setTimeout(render,40));else setTimeout(render,40);
document.addEventListener("gcseasy:done",()=>{if(location.pathname.replace(/\/+$/,"")===BASE)renderHome()});
})();

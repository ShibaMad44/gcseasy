/* GCSEasy Maths mini-site: home, topics, topic pages, practice, formulas, flashcards, exam. */
(function(){
const M=window.MCORE,N=window.MNOTES||{},S=window.Subsite,esc=S.esc,h=S.href;
const KEY="maths-v1";let st={};try{st=JSON.parse(localStorage.getItem(KEY)||"{}")||{}}catch(e){st={}}
st.rag=st.rag||{};st.tally=st.tally||{r:0,t:0};st.best=st.best||{};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
let PAPER=(()=>{let p="";try{p=localStorage.getItem("gcseasy-mathspaper")||"1"}catch(e){}return ["1","2","3"].includes(p)?p:"1"})();
const setPaper=p=>{PAPER=p;try{localStorage.setItem("gcseasy-mathspaper",p)}catch(e){}};
const slug=n=>n.toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const TOP=M.T.map(([s,n,f,c,g],i)=>({i,s,n,slug:slug(n),nc:f.includes("n"),clips:c,gens:g,note:N[n]||{}}));
const STRANDS=["Number","Algebra","Ratio & Proportion","Geometry","Trigonometry","Probability","Statistics"].filter(s=>TOP.some(t=>t.s===s));
const bySlug=Object.fromEntries(TOP.map(t=>[t.slug,t]));
const ordered=STRANDS.flatMap(s=>TOP.filter(t=>t.s===s));
const rag=t=>st.rag[t.i]||"";
const RAGL={r:"Red: I don't get it",o:"Orange: getting there",g:"Green: confident"};
const corbett=t=>"https://corbettmaths.com/?s="+encodeURIComponent(t.n.replace(/\(.*?\)/g,"").split(/[:,;/]/)[0].trim());
/* step-by-step lessons (from lessons-maths.js) linked to topics */
const LMAP={indices:["Laws of Indices","Negative and Fractional Indices","Surds Calculations","Rationalising Fractional Surds","Laws of Indices (algebra)"],percent:["Percentages of an Amount","Reverse Percentages","Compound Interest","Depreciation"],bounds:["Error Intervals","Calculating with Bounds"],ratio:["Sharing in a Ratio","Three Part Ratios","Direct Proportion","Inverse Proportion","Recipes","Writing Ratios as Fractions"],lines:["Linear Graphs","Perpendicular Lines"],quadratics:["Factorising Quadratics","Solving Quadratic Equations","The Quadratic Formula","Completing the Square","Quadratic Graphs"],simul:["Linear Simultaneous Equations","Quadratic Simultaneous Equations"],sequences:["Linear Sequences","Quadratic Sequences","Geometric Sequences"],trig:["SOHCAHTOA Side Lengths","SOHCAHTOA Angles","Sine Rule","Cosine Rule","Area of a Triangle","Exact Trigonometry"],angles:["Angles in Parallel Lines","Angles in Polygons","Triangles & Quadrilaterals"],circles:["Circle Theorems","Area & Circumference of Circles","Circle Sectors"],area:["Area of 2D Shapes","Volume of 3D Shapes","Surface Area of 3D Shapes","Cylinders, Cones & Spheres"],prob:["Probability Trees (Independent)","Probability Trees (Dependent)","Venn Diagrams","Probability from a Table","Two Way Tables","Frequency Trees","Set Theory","Relative Frequency"],averages:["Averages","Averages from a Table","Grouped Frequency Tables","Reverse Mean","Averages from a Stem and Leaf"],histograms:["Histograms"],boxplots:["Box Plots","Interquartile Range","Cumulative Frequency Graphs"]};
const LESSONS=(window.LESSONS&&window.LESSONS.maths)||[];
const lessonFor=t=>{const id=Object.keys(LMAP).find(k=>LMAP[k].includes(t.n));return id&&LESSONS.find(l=>l.id===id)};
function openLesson(id){if(window.Study&&Study.lesson)Study.lesson(id)}

/* ---------- shared bits ---------- */
function progressBar(list){const n=list.length,c=k=>list.filter(t=>rag(t)===k).length,g=c("g"),o=c("o"),r=c("r");
  return {g,o,r,u:n-g-o-r,n,html:`<div class="ssprog" role="img" aria-label="${g} green, ${o} orange, ${r} red out of ${n}"><i class="g" style="width:${g/n*100}%"></i><i class="o" style="width:${o/n*100}%"></i><i class="r" style="width:${r/n*100}%"></i></div>`}}
const paperSeg=()=>`<div class="ssseg" role="group" aria-label="Paper you're revising for">${[["1","Paper 1"],["2","Paper 2"],["3","Paper 3"]].map(([p,l])=>`<button type="button" data-paper="${p}" class="${PAPER===p?"on":""}" aria-pressed="${PAPER===p}">${l}</button>`).join("")}</div>`;
function wirePaper(root,after){root.querySelectorAll("[data-paper]").forEach(b=>b.onclick=()=>{setPaper(b.dataset.paper);root.querySelectorAll("[data-paper]").forEach(x=>{x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b)});if(after)after()})}
const row=t=>`<li><a href="${h("topics/"+t.slug)}" data-ss><span class="dot ${rag(t)||"u"}" title="${rag(t)?RAGL[rag(t)]:"Not rated yet"}"></span><span class="nm">${esc(t.n)}</span>${t.note.g?`<span class="gr">Grade ${t.note.g}</span>`:""}<span class="chev" aria-hidden="true">›</span></a></li>`;

/* ---------- home ---------- */
const areaCard=(s,limit)=>{const l=TOP.filter(t=>t.s===s),p=progressBar(l),shown=limit?l.slice(0,limit):l;
  return `<section class="ssarea" id="${slug(s)}"><header><div><h2><a href="${h("topics#"+slug(s))}" data-ss>${s}</a></h2><span>${p.g} of ${p.n} green</span></div>${p.html}</header>
  <ul class="sstl">${shown.map(t=>`<li><a href="${h("topics/"+t.slug)}" data-ss><span class="dot ${rag(t)||"u"}"></span><span class="nm">${esc(t.n)}</span>${t.note.g?`<span class="gr">Gr ${t.note.g}</span>`:""}</a></li>`).join("")}</ul>
  ${limit&&l.length>limit?`<a class="ssmore" href="${h("topics#"+slug(s))}" data-ss>All ${l.length} ${s} topics ›</a>`:""}</section>`};
function home(){
  const pb=progressBar(TOP),last=st.last&&bySlug[st.last];
  const reds=TOP.filter(t=>rag(t)==="r"),oranges=TOP.filter(t=>rag(t)==="o");
  const focus=(reds.length?reds:oranges).slice(0,6);
  const html=`<div class="sshero"><div class="intro"><div><h1>Maths</h1><p class="sslead">Edexcel GCSE Higher. Every topic has a method, a worked example and questions to try, with full working.</p></div>
    ${last?`<a class="ssgo" href="${h("topics/"+last.slug)}" data-ss><span><span>Carry on where you left off</span><b>${esc(last.n)}</b></span><span class="arr">Open ›</span></a>`:`<a class="ssgo" href="${h("topics")}" data-ss><span><span>Start here</span><b>Pick a topic to learn</b></span><span class="arr">Topics ›</span></a>`}</div>
   <div class="sspanel"><h2>Your progress</h2><div class="ssbig">${pb.g}<small>of ${pb.n} topics confident</small></div><div style="margin-top:14px">${pb.html}</div>
    <div class="sskey"><span><span class="dot g"></span> <b>${pb.g}</b> green</span><span><span class="dot o"></span> <b>${pb.o}</b> orange</span><span><span class="dot r"></span> <b>${pb.r}</b> red</span><span><span class="dot u"></span> <b>${pb.u}</b> not rated</span></div>
    <div class="ssstat" style="margin-top:14px"><div><b>${st.tally.r}</b><span>questions right</span></div><div><b>${st.best[PAPER]||0}/10</b><span>best Paper ${PAPER} mini mock</span></div></div></div></div>
  <div class="ssact" style="margin-bottom:8px">
   <a href="${h("practice")}" data-ss><b>Practise questions</b><span>Endless questions, working shown</span></a>
   <a href="${h("practice?mode=mini")}" data-ss><b>10-question mini mock</b><span>Mixed topics, with a score</span></a>
   <a href="${h("flashcards")}" data-ss><b>Flashcards</b><span>Formulas and facts to know</span></a>
   <a href="${h("formulas")}" data-ss><b>Formulas</b><span>On the sheet, and ones to learn</span></a>
  </div>
  <div class="sscols" style="margin-top:10px"><div>
    <div class="sssec-h"><h2>Topics by area</h2><a href="${h("topics")}" data-ss>See all ${TOP.length} ›</a></div>
    <div class="ssareas">${STRANDS.map(s=>areaCard(s,6)).join("")}</div></div>
   <div class="ssstack" style="margin-top:26px">
    <div class="sspanel"><h2>Paper you're revising for</h2>${paperSeg()}<p class="sstally" style="margin:10px 0 0">Paper 1 is non-calculator, so its practice only uses questions you can do by hand.</p></div>
    <div class="sspanel"><h2>${reds.length?"Fix these first":oranges.length?"Nearly there":"Fix these first"}</h2>${focus.length?`<ul class="sstl" style="margin:0 -16px">${focus.map(t=>`<li><a href="${h("topics/"+t.slug)}" data-ss><span class="dot ${rag(t)}"></span><span class="nm">${esc(t.n)}</span></a></li>`).join("")}</ul>`:`<p class="sstally" style="margin:0">Rate topics red, orange or green on each topic page. Your red ones will show here.</p>`}</div>
    ${LESSONS.length?`<div class="sspanel"><h2>Step-by-step lessons</h2><div class="sslinks">${LESSONS.map(l=>`<a href="#" data-lesson="${l.id}"><b>${esc(l.title)}</b><span>About ${l.mins||8} minutes</span></a>`).join("")}</div></div>`:""}
   </div></div>`;
  return {title:"",html,after:root=>{wirePaper(root,()=>S.render(true));root.querySelectorAll("[data-lesson]").forEach(b=>b.onclick=e=>{e.preventDefault();openLesson(b.dataset.lesson)})}};
}

/* ---------- topic list ---------- */
let tfilt="all",tq="";
function topics(){
  const html=`<h1>Topics</h1><p class="sslead">All ${TOP.length} Higher topics, grouped by area. Open one to learn it, then rate how confident you feel.</p>
  <div class="sstools"><input class="sssearch" id="tq" type="search" placeholder="Search topics, e.g. surds" value="${esc(tq)}" aria-label="Search topics">
  <div class="ssfilter" id="tf">${[["all","All"],["r","Red"],["o","Orange"],["u","Not rated"],["nc","Non-calculator"],["hi","Grade 7 to 9"]].map(([k,l])=>`<button type="button" data-f="${k}" class="${tfilt===k?"on":""}">${l}</button>`).join("")}</div></div>
  <div id="tl" class="ssareas"></div>`;
  return {title:"Topics",html,after:root=>{
    const draw=()=>{const q=tq.trim().toLowerCase();const ok=t=>(!q||t.n.toLowerCase().includes(q))&&(tfilt==="all"||(tfilt==="u"&&!rag(t))||(tfilt===rag(t))||(tfilt==="nc"&&t.nc)||(tfilt==="hi"&&(t.note.g||0)>=7));
      const out=STRANDS.map(s=>{const l=TOP.filter(t=>t.s===s&&ok(t));if(!l.length)return "";const all=TOP.filter(t=>t.s===s),p=progressBar(all);
        return `<section class="ssarea" id="${slug(s)}"><header><div><h2>${s}</h2><span>${p.g} of ${p.n} green</span></div>${p.html}</header><ul class="sstl">${l.map(t=>`<li><a href="${h("topics/"+t.slug)}" data-ss><span class="dot ${rag(t)||"u"}"></span><span class="nm">${esc(t.n)}</span>${t.note.g?`<span class="gr">Gr ${t.note.g}</span>`:""}</a></li>`).join("")}</ul></section>`}).join("");
      root.querySelector("#tl").innerHTML=out||`<p class="sslead">No topics match. Try a different search or filter.</p>`};
    draw();root.querySelector("#tq").oninput=e=>{tq=e.target.value;draw()};
    root.querySelectorAll("#tf button").forEach(b=>b.onclick=()=>{tfilt=b.dataset.f;root.querySelectorAll("#tf button").forEach(x=>x.classList.toggle("on",x===b));draw()});
    if(location.hash){const t=root.querySelector(location.hash);if(t)setTimeout(()=>t.scrollIntoView(),40)}
  }};
}

/* ---------- a topic ---------- */
function topic(sl){
  const t=bySlug[sl];if(!t)return null;st.last=t.slug;save();
  const n=t.note,idx=ordered.indexOf(t),prev=ordered[idx-1],next=ordered[idx+1],les=lessonFor(t);
  let k=0;const sec=(title,body,cls)=>`<section class="sssec${cls?" "+cls:""}"><h2><i>${++k}</i>${title}</h2>${body}</section>`;
  const ex=n.e?`<div class="ssex"><div class="q">${esc(n.e[0])}</div>${n.e.slice(1,-1).map(l=>`<div class="ln">${esc(l)}</div>`).join("")}<div class="ans">${esc(n.e[n.e.length-1])}</div></div>`:"";
  const idea=n.k?sec("The idea",`<p>${esc(n.k)}</p>`,"idea"):"";
  const how=n.s?sec("How to do it",`<ol>${n.s.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`):"";
  const wex=ex?sec("Worked example",ex):"";
  const watch=n.m?sec("Watch out",`<p>${esc(n.m)}</p>`,"warnsec"):"";
  const tryit=t.gens.length?sec("Try it",`<div id="tq1"></div>`):"";
  const conf=`<section class="sssec"><h2>How confident are you?</h2><div class="ssrag" id="rg">${["r","o","g"].map(c=>`<button type="button" data-c="${c}" class="${c}${rag(t)===c?" on":""}" aria-pressed="${rag(t)===c}"><span class="dot ${c}"></span>${{r:"Don't get it",o:"Getting there",g:"Confident"}[c]}</button>`).join("")}</div></section>`;
  const more=`<section class="sssec"><h2>Watch and practise more</h2><div class="sslinks">
    ${les?`<a href="#" data-lesson="${les.id}"><b>Step-by-step lesson</b><span>${esc(les.title)}</span></a>`:""}
    ${t.clips.map(c=>`<a href="${M.mwUrl(c)}" target="_blank" rel="noopener"><b>MathsWatch clip ${c}</b><span>Video and questions (school login)</span></a>`).join("")}
    <a href="${corbett(t)}" target="_blank" rel="noopener"><b>Corbettmaths</b><span>Video, worksheet and answers</span></a>
    <a href="https://mathsgenie.co.uk/gcse/maths/edexcel/questions" target="_blank" rel="noopener"><b>Maths Genie</b><span>Past exam questions on this topic</span></a></div></section>`;
  const pn=`<nav class="sspn" aria-label="Next and previous topic">${prev?`<a href="${h("topics/"+prev.slug)}" data-ss><span>‹ Previous</span>${esc(prev.n)}</a>`:"<span></span>"}${next?`<a class="nx" href="${h("topics/"+next.slug)}" data-ss><span>Next ›</span>${esc(next.n)}</a>`:""}</nav>`;
  const html=`<div class="sstop"><h1>${esc(t.n)}</h1>
  <div class="ssmeta"><span>${t.s}</span>${n.g?`<span>Around grade ${n.g}</span>`:""}${t.nc?`<span>Often on the non-calculator paper</span>`:""}${t.clips.length?`<span>MathsWatch ${t.clips.join(", ")}</span>`:""}</div></div>
  <div class="sstgrid"><div class="sslearn">${idea}<div class="pair">${how}${wex}</div>${watch}<div class="pnpc">${pn}</div></div>
   <div class="ssaside ssstack">${tryit}${conf}${more}</div></div><div class="pnph" style="margin-top:16px">${pn}</div>`;
  const rail=`<p>${t.s}</p>${TOP.filter(x=>x.s===t.s).map(x=>`<a href="${h("topics/"+x.slug)}" data-ss${x===t?' aria-current="page"':""}><span class="dot ${rag(x)||"u"}"></span>${esc(x.n)}</a>`).join("")}`;
  const crumb=`<a href="${h("")}" data-ss>Maths</a> › <a href="${h("topics")}" data-ss>Topics</a> › <a href="${h("topics#"+slug(t.s))}" data-ss>${t.s}</a> › <b>${esc(t.n)}</b>`;
  return {title:t.n,html,rail,crumb,after:root=>{
    root.querySelectorAll("#rg button").forEach(b=>b.onclick=()=>{const c=b.dataset.c;if(st.rag[t.i]===c)delete st.rag[t.i];else st.rag[t.i]=c;save();
      root.querySelectorAll("#rg button").forEach(x=>{const on=st.rag[t.i]===x.dataset.c;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)});
      const cur=document.querySelector('.sslocal a[aria-current] .dot');if(cur)cur.className="dot "+(st.rag[t.i]||"u")});
    root.querySelectorAll("[data-lesson]").forEach(a=>a.onclick=e=>{e.preventDefault();openLesson(a.dataset.lesson)});
    if(t.gens.length)Practice(root.querySelector("#tq1"),{pool:()=>[t],count:3,inline:true});
  }};
}

/* ---------- practice engine ---------- */
function parse(s){s=String(s).trim().replace(/[£€$°%,]|cm³|cm²|cm|km\/h|km|mm|m\b|g\b/gi,"").replace(/−/g,"-").trim();if(!s)return NaN;
  let m=s.match(/^(-?\d+)\s+(\d+)\/(\d+)$/);if(m){const w=+m[1];return w+(w<0?-1:1)*(+m[2]/+m[3])}
  m=s.match(/^(-?\d*\.?\d+)\s*\/\s*(-?\d*\.?\d+)$/);if(m)return +m[1]/+m[2];return parseFloat(s)}
function toFrac(x){for(let d=1;d<=400;d++){const n=Math.round(x*d);if(Math.abs(n/d-x)<1e-9)return `${n}/${d}`.replace("-","−")}return String(+x.toFixed(4))}
const showAns=(a,q)=>a.map(v=>q.frac&&Math.abs(v-Math.round(v))>1e-9?toFrac(v):(+v.toFixed(4))).join(", ");
function Practice(box,o){let n=0,right=0,cur=null;
  function next(){if(o.count&&n>=o.count){box.innerHTML=`<div class="ssq${o.big?" big":""}"><p class="qt">${right} out of ${o.count} right.</p><p class="tag">${right===o.count?"Nice. Mark this topic green if you feel confident.":"Read the worked example again, then try more."}</p><div class="row"><button class="btn p" type="button" id="pa">Try ${o.count} more</button>${o.inline?`<a class="btn" href="${h("practice?topic="+o.pool()[0].slug)}" data-ss>Practise this topic more</a>`:""}</div></div>`;
      box.querySelector("#pa").onclick=()=>{n=0;right=0;next()};if(o.onEnd)o.onEnd(right);return}
    const p=o.pool();const t=p[Math.floor(Math.random()*p.length)];const g=t.gens[Math.floor(Math.random()*t.gens.length)];cur=Object.assign({t},M.G[g]());draw()}
  function draw(){const q=cur;
    const head=`<div class="tag">${[o.inline?"":esc(q.t.n),o.count?`Question ${n+1} of ${o.count}`:""].filter(Boolean).join(" · ")}</div>`;
    if(q.opts){box.innerHTML=`<div class="ssq${o.big?" big":""}">${head}<p class="qt">${q.q}</p><div class="opts">${q.opts.map((x,j)=>`<button class="opt" type="button" data-j="${j}">${x}</button>`).join("")}</div><div class="fbw"></div></div>`;
      box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const j=+b.dataset.j;box.querySelectorAll(".opt").forEach(x=>{const k=+x.dataset.j;x.disabled=true;if(k===q.c)x.classList.add("right");else if(k===j)x.classList.add("wrong")});done(j===q.c)})}
    else{const ans=Array.isArray(q.a)?q.a:[q.a],labels=q.labels||ans.map(()=>"");
      box.innerHTML=`<div class="ssq${o.big?" big":""}">${head}<p class="qt">${q.q}</p><div class="pins">${ans.map((_,k)=>`<label>${labels[k]?`<span>${labels[k]}</span>`:""}<input data-k="${k}" inputmode="text" autocomplete="off" placeholder="${q.frac?"e.g. 3/4":"Answer"}" aria-label="${labels[k]||"Answer"}"></label>`).join("")}${q.unit?`<span class="tag">${q.unit}</span>`:""}<button class="btn p" type="button" data-chk>Check</button></div><div class="fbw"></div></div>`;
      const ins=[...box.querySelectorAll(".pins input")];
      const go=()=>{const vals=ins.map(i=>parse(i.value));if(vals.some(isNaN)){box.querySelector(".fbw").innerHTML='<div class="fb no">Fill in every box with a number (fractions like 3/4 are fine).</div>';return}
        const tol=q.tol!=null?q.tol:q.frac?.0015:Math.max(1e-6,Math.abs(ans[0])*1e-6);const ok=vals.every((v,k)=>Math.abs(v-ans[k])<=tol+1e-9);
        ins.forEach(i=>i.disabled=true);box.querySelector("[data-chk]").disabled=true;done(ok,ans)};
      box.querySelector("[data-chk]").onclick=go;ins.forEach(i=>i.onkeydown=e=>{if(e.key==="Enter")go()});if(!o.inline)ins[0].focus()}}
  function done(ok,ans){st.tally.t++;if(ok){st.tally.r++;right++;if(window.GCSEasy&&GCSEasy.addXP)GCSEasy.addXP(1,"maths",80)}save();
    const q=cur;box.querySelector(".fbw").innerHTML=`<div class="fb ${ok?"ok":"no"}">${ok?"Correct":"Not quite"+(ans?`. Answer: ${showAns(ans,q)}${q.unit?" "+q.unit:""}`:"")}</div><div class="work"><b>Working</b><br>${q.w}</div><div class="row"><button class="btn p" type="button" data-nx>${o.count&&n>=o.count-1?"See score":"Next question"}</button>${o.inline?"":`<a class="btn" href="${h("topics/"+q.t.slug)}" data-ss>Learn this topic</a>`}</div>`;
    box.querySelector("[data-nx]").onclick=()=>{n++;next()};if(o.onAnswer)o.onAnswer()}
  next()}

function practice(params){
  const withGen=TOP.filter(t=>t.gens.length);let mode=params.get("mode")||(params.get("topic")?"topic":"mix"),tsl=params.get("topic")||st.ptopic||withGen[0].slug;
  if(!bySlug[tsl]||!bySlug[tsl].gens.length)tsl=withGen[0].slug;
  const html=`<h1>Practice</h1><p class="sslead" id="plead"></p>
  <div class="sscols" style="margin-top:18px"><div id="pbox"></div>
   <div class="ssstack"><div class="sspanel"><span class="sslabel">What to practise</span><div class="ssfilter" id="pm">${[["mix","Mixed topics"],["topic","One topic"],["mini","Mini mock (10)"]].map(([k,l])=>`<button type="button" data-m="${k}" class="${mode===k?"on":""}">${l}</button>`).join("")}</div>
     <div id="tsel" ${mode==="topic"?"":"hidden"} style="margin-top:10px"><select class="sssearch" id="ts" aria-label="Choose a topic">${STRANDS.map(s=>`<optgroup label="${s}">${withGen.filter(t=>t.s===s).map(t=>`<option value="${t.slug}"${t.slug===tsl?" selected":""}>${esc(t.n)}</option>`).join("")}</optgroup>`).join("")}</select></div></div>
    <div class="sspanel"><span class="sslabel">Paper</span>${paperSeg()}</div>
    <div class="sspanel"><span class="sslabel">Your score</span><div class="ssstat" id="pst"></div></div></div></div>`;
  return {title:"Practice",html,after:root=>{
    const lead=()=>{root.querySelector("#plead").textContent=(PAPER!=="1"?`Paper ${PAPER}: calculator allowed, but write your working down.`:"Paper 1: no calculator. Work these out on paper.")+" Every question shows the full working after you answer."};
    const tally=()=>{root.querySelector("#pst").innerHTML=`<div><b>${st.tally.r}</b><span>right</span></div><div><b>${st.tally.t?Math.round(st.tally.r/st.tally.t*100):0}%</b><span>of ${st.tally.t} answered</span></div><div><b>${st.best[PAPER]||0}/10</b><span>best mini mock</span></div><div><b>${TOP.filter(t=>rag(t)==="g").length}</b><span>topics green</span></div>`};
    const pool=()=>{if(mode==="topic")return [bySlug[tsl]];const p=withGen.filter(t=>PAPER==="1"?t.nc:true);return p.length?p:withGen};
    const run=()=>Practice(root.querySelector("#pbox"),{pool,big:true,count:mode==="mini"?10:0,onAnswer:tally,onEnd:r=>{if(mode==="mini"&&r>(st.best[PAPER]||0)){st.best[PAPER]=r;save();tally()}}});
    root.querySelectorAll("#pm button").forEach(b=>b.onclick=()=>{mode=b.dataset.m;root.querySelectorAll("#pm button").forEach(x=>x.classList.toggle("on",x===b));root.querySelector("#tsel").hidden=mode!=="topic";run()});
    root.querySelector("#ts").onchange=e=>{tsl=e.target.value;st.ptopic=tsl;save();run()};
    wirePaper(root,()=>{lead();tally();run()});lead();tally();run()}};
}

/* ---------- formulas, flashcards, exam ---------- */
function formulas(){
  const d=document.createElement("div");d.innerHTML=M.FORMULAS_HTML;const warn=d.querySelector(".warn");const groups=[];let cur=null;
  [...d.children].forEach(el=>{if(el.classList.contains("warn"))return;if(el.tagName==="H3"){cur={h:el.innerHTML,body:""};groups.push(cur)}else if(cur)cur.body+=el.outerHTML});
  return {title:"Formulas",html:`<h1>Formulas</h1><p class="sslead">${warn?warn.innerHTML:""}</p><div class="ssfgrid" style="margin-top:18px">${groups.map(g=>`<section class="sspanel"><h3>${g.h}</h3>${g.body}</section>`).join("")}</div>`}}
let fcStrand="all";
function flashcards(){
  const STR={all:"All",N:"Number",A:"Algebra",G:"Geometry",S:"Stats and probability"};
  const html=`<h1>Flashcards</h1><p class="sslead">Tap the card to flip it. Cards you get wrong come back at the end.</p>
  <div class="sscols" style="margin-top:18px"><div><button type="button" class="ssfc" id="fc"></button>
   <div style="display:flex;gap:8px;margin-top:10px"><button class="btn b" type="button" id="fa" style="flex:1">Again</button><button class="btn g" type="button" id="fg" style="flex:1">Got it</button></div></div>
   <div class="ssstack"><div class="sspanel"><span class="sslabel">Which cards</span><div class="ssfilter" id="ff">${Object.entries(STR).map(([k,l])=>`<button type="button" data-s="${k}" class="${fcStrand===k?"on":""}">${l}</button>`).join("")}</div></div>
    <div class="sspanel"><span class="sslabel">This round</span><div class="ssstat" id="fcp"></div></div></div></div>`;
  return {title:"Flashcards",html,after:root=>{let deck=[],i=0,back=false,got=0,again=0;
    const deal=()=>{deck=M.shuf(M.CARDS.filter(c=>fcStrand==="all"||c[0]===fcStrand).slice());i=0;got=0;again=0;back=false;show()};
    const show=()=>{const c=deck[i],el=root.querySelector("#fc");root.querySelector("#fcp").innerHTML=`<div><b>${got}</b><span>learnt</span></div><div><b>${Math.max(0,deck.length-i)}</b><span>left</span></div>`;
      if(!c){el.className="ssfc";el.innerHTML=`All done<small>Tap to go again</small>`;el.onclick=deal;return}
      el.className="ssfc"+(back?" back":"");el.innerHTML=`${esc(back?c[2]:c[1])}<small>${back?"Answer":"Tap to flip"}</small>`;el.onclick=()=>{back=!back;show()}};
    root.querySelector("#fa").onclick=()=>{if(!deck[i])return;deck.push(deck[i]);i++;back=false;show()};
    root.querySelector("#fg").onclick=()=>{if(!deck[i])return;got++;i++;back=false;show()};
    root.querySelectorAll("#ff button").forEach(b=>b.onclick=()=>{fcStrand=b.dataset.s;root.querySelectorAll("#ff button").forEach(x=>x.classList.toggle("on",x===b));deal()});deal()}};
}
function exam(){
  const hi=TOP.filter(t=>(t.note.g||0)>=8);
  const html=`<h1>Exam</h1><p class="sslead">Three papers, all Higher tier. Paper 1 is non-calculator; Papers 2 and 3 allow a calculator.</p>
  <div class="sscols" style="margin-top:18px"><div class="ssstack"><div class="sspanel mtips">${M.TIPS_HTML}</div>
    <div class="sspanel"><h2>Past papers and exam questions</h2><div class="sslinks wide">
     <a href="https://mathsgenie.co.uk/gcse/maths/edexcel/questions" target="_blank" rel="noopener"><b>Maths Genie question bank</b><span>Questions by topic and grade, with answers</span></a>
     <a href="https://mathsgenie.co.uk/gcse/maths/edexcel/papers" target="_blank" rel="noopener"><b>Maths Genie past papers</b><span>Edexcel papers with mark schemes</span></a>
     <a href="https://mathsgenie.co.uk/gcse/maths/edexcel/predicted-papers" target="_blank" rel="noopener"><b>Predicted papers</b><span>Full mock papers</span></a>
     <a href="https://mathsgenie.co.uk/gcse/maths/edexcel/45-min-tests" target="_blank" rel="noopener"><b>45-minute tests</b><span>Short timed tests</span></a>
     <a href="https://corbettmaths.com/contents/" target="_blank" rel="noopener"><b>Corbettmaths</b><span>Videos, worksheets and practice</span></a>
     <a href="https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html" target="_blank" rel="noopener"><b>Pearson Edexcel</b><span>Official past papers</span></a></div></div></div>
   <section class="ssarea"><header><div><h2>Grade 8 and 9 topics</h2><span>${hi.length}</span></div><p class="sstally" style="margin:0">A grade 9 needs these, and no careless slips on the easier questions.</p></header>
    <ul class="sstl">${hi.map(t=>`<li><a href="${h("topics/"+t.slug)}" data-ss><span class="dot ${rag(t)||"u"}"></span><span class="nm">${esc(t.n)}</span><span class="gr">Gr ${t.note.g}</span></a></li>`).join("")}</ul></section></div>`;
  return {title:"Exam",html}}

S.start({id:"maths",name:"Maths",short:"Ma",base:"/maths",tagline:"Edexcel Higher",
  nav:[["","Home","home"],["topics","Topics","list"],["practice","Practice","pencil"],["formulas","Formulas","sigma"],["flashcards","Cards","cards"],["exam","Exam","exam"]],
  bottom:["","topics","practice","formulas","exam"],
  route(p,q){if(p==="")return home();if(p==="topics")return topics();if(p.startsWith("topics/"))return topic(p.slice(7));
    if(p==="practice")return practice(q);if(p==="formulas")return formulas();if(p==="flashcards")return flashcards();if(p==="exam")return exam();return null}});
if(window.Study&&Study.init)try{Study.init({id:"maths",key:"maths-cards-v1",topics:{N:"Number",A:"Algebra",G:"Geometry",S:"Stats and probability"},cards:[],figs:{},sets:[],noQuiz:true})}catch(e){}
})();

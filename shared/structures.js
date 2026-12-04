/* GCSEasy: grade 9 answer structures for English Language (AQA 8700) and English Literature (OCR J352).
   Renders into #p-st. Uses window.LPAPER (language) or window.PAPER (literature). */
(function(){
const css=`
.st-intro{margin:0 0 14px}
.st-legend{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px;font-size:.84rem}
.st-legend span{padding:2px 8px;border-radius:6px}
.st{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:16px 16px 12px;margin:0 0 16px}
.st h3{margin:0 0 4px;font:700 1.12rem/1.3 var(--display)}
.st .for{margin:0 0 10px;color:var(--muted);font-size:.9rem}
.st ol.mv{margin:8px 0 12px;padding-left:22px}
.st ol.mv li{margin:.35em 0}
.st .ex{border-left:4px solid var(--accent);background:var(--bg);padding:12px 14px;border-radius:6px;line-height:1.75;margin:10px 0}
.st .ex p{margin:.3em 0}
.st .why{font-size:.9rem;color:var(--muted);margin:6px 0 0}
.st table{width:100%;border-collapse:collapse;font-size:.93rem;margin:8px 0}
.st td,.st th{border-top:1px solid var(--line);padding:8px 6px;vertical-align:top;text-align:left}
.st th{font-size:.85rem;color:var(--muted)}
.st .starters{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.st .starters span{border:1px solid var(--line);border-radius:6px;padding:3px 8px;font-size:.88rem;background:var(--bg)}
.m1{background:#FDE7A9}.m2{background:#D6E8FB}.m3{background:#DDF1DC}.m4{background:#F7DCE6}.m5{background:#E8E1F7}.m6{background:#FBE3D0}
:root[data-theme="dark"] .m1{background:#4A3F12}:root[data-theme="dark"] .m2{background:#16314D}:root[data-theme="dark"] .m3{background:#1C3A1E}:root[data-theme="dark"] .m4{background:#45202D}:root[data-theme="dark"] .m5{background:#2E2648}:root[data-theme="dark"] .m6{background:#47301C}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]) .m1{background:#4A3F12}:root:not([data-theme="light"]) .m2{background:#16314D}:root:not([data-theme="light"]) .m3{background:#1C3A1E}:root:not([data-theme="light"]) .m4{background:#45202D}:root:not([data-theme="light"]) .m5{background:#2E2648}:root:not([data-theme="light"]) .m6{background:#47301C}}
.st details{margin-top:8px}.st summary{cursor:pointer;font-weight:700;color:var(--accent)}
`;
const legend=(...l)=>`<div class="st-legend">${l.map((t,i)=>`<span class="m${i+1}">${t}</span>`).join("")}</div>`;
const card=(t,f,body)=>`<div class="st"><h3>${t}</h3><p class="for">${f}</p>${body}</div>`;
const steps=a=>`<ol class="mv">${a.map(x=>`<li>${x}</li>`).join("")}</ol>`;
const st=a=>`<div class="starters">${a.map(x=>`<span>${x}</span>`).join("")}</div>`;
const up=rows=>`<table><tr><th>Grade 5 sentence</th><th>Grade 9 sentence</th></tr>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</table>`;

/* ---------- LITERATURE ---------- */
const PARA6=card("The grade 9 paragraph: six moves","Use it instead of PEEL for every literature essay. PEEL makes you explain one quote once; this makes you build an argument.",
steps(["<b>Concept</b>: open with an idea about the writer's purpose, not a feature. Not \"Priestley uses a metaphor\" but \"Priestley exposes how capitalism trains people to stop seeing each other\".",
"<b>Evidence</b>: a short, embedded quote (2–6 words), woven into your own sentence.",
"<b>Zoom</b>: pick one word or technique and squeeze it. Connotations, sound, word class, position in the line.",
"<b>Alternative</b>: offer a second reading. \"Alternatively…\", \"However, it could also suggest…\". This is the single biggest jump from grade 7 to 9.",
"<b>Writer and context</b>: why would the writer want this effect on <i>their</i> audience? Context must explain purpose, not decorate.",
"<b>Link</b>: connect to another moment in the text, or back to your thesis, to show you're tracking an argument across the whole text."])+
legend("Concept","Evidence","Zoom","Alternative","Writer and context","Link")+
`<div class="ex"><p><span class="m1">Priestley presents Mr Birling's capitalism as a kind of deliberate blindness, a refusal to see anyone outside his own family.</span> <span class="m2">He insists a man must "look after himself and his own",</span> <span class="m3">and the possessive "his own" draws a tight boundary around the Birling household, as if responsibility were property that stops at the front door.</span> <span class="m4">Perhaps more chillingly, "himself" comes first: even family is an afterthought to self-interest.</span> <span class="m5">Writing in 1945, as Britain debated the welfare state, Priestley wants his audience to recognise this language and reject it, because the war had shown that a nation survives only when people take care of strangers.</span> <span class="m6">This is why the Inspector's final speech answers Birling so directly: "his own" becomes "We are members of one body".</span></p></div>
<p class="why">Notice: no sentence just says "this shows". Every sentence moves the argument forward.</p>`);

const THESIS=card("The thesis introduction","Two or three sentences. Answers the question straight away with a big idea about the writer's purpose. No context lecture, no \"In this essay I will\".",
steps(["<b>The answer</b>: how the writer presents the theme or character, in one confident sentence.","<b>The journey</b>: how this changes across the text (beginning → end).","<b>The purpose</b>: why the writer wanted this, for their audience."])+
`<div class="ex"><p><b>Q: How does Stevenson present duality in Jekyll and Hyde?</b></p><p>Stevenson presents duality not as a scientific accident but as the hidden condition of every respectable Victorian gentleman. What begins as Jekyll's experiment to separate good from evil ends with the horrifying realisation that Hyde was never a stranger, only Jekyll without his mask. Through this, Stevenson warns his middle-class readers that repression does not destroy desire; it makes it monstrous.</p></div>
<div class="ex"><p><b>Q: How does Shakespeare present conflict in Romeo and Juliet?</b></p><p>Shakespeare presents conflict as an inherited sickness that infects love itself. The feud that opens the play as street violence gradually moves inside the lovers' language, until their passion can only express itself through images of death. For an Elizabethan audience taught to obey family and fate, the tragedy questions whether hatred handed down by fathers is any less destructive than a plague.</p></div>`);

const ESSAY=card("The 40-mark essay skeleton","Section B essays (Jekyll and Hyde, Romeo and Juliet). About 45–55 minutes.",
`<table><tr><th>Part</th><th>What goes in it</th><th>Time</th></tr>
<tr><td>Plan</td><td>Thesis + 3–4 moments across the text (start, middle, end) + one quote each</td><td>5 min</td></tr>
<tr><td>Thesis</td><td>As above: answer, journey, purpose</td><td>3 min</td></tr>
<tr><td>Extract paragraph(s)</td><td>If there's an extract, start there: 1–2 six-move paragraphs, close analysis of language</td><td>12 min</td></tr>
<tr><td>Across the text</td><td>2–3 six-move paragraphs, each a <b>stage</b> of the argument, in the order of the text</td><td>25 min</td></tr>
<tr><td>Conclusion</td><td>Return to purpose. What does the ending finally say? Don't summarise; push one step further</td><td>3 min</td></tr>
<tr><td>Check</td><td>SPaG: 4 marks in Section B</td><td>2 min</td></tr></table>
<p class="why">Each paragraph should begin with a concept that is <b>different</b> from the last: the argument develops. A grade 6 essay makes the same point three times with three quotes.</p>`);

const COMPARE=card("The integrated comparison paragraph","Paper 1 part (a): your set text extract vs the unseen extract. Paper 2 part (a): your Conflict poem vs the unseen poem.",
steps(["<b>Shared concept</b>: what both texts are doing, in one sentence that names both.","<b>Text A</b>: quote + zoom.","<b>Pivot</b>: a comparative connective that does real work (whereas, yet, by contrast, likewise, both… but).","<b>Text B</b>: quote + zoom on a <i>similar method</i> or a contrasting one.","<b>The difference that matters</b>: why the writers' purposes differ (era, form, viewpoint)."])+
legend("Shared concept","Text A","Pivot","Text B","Why they differ")+
`<div class="ex"><p><span class="m1">Both Byron and Douglas confront the moment when an enemy army or soldier is destroyed, but they draw opposite lessons from it.</span> <span class="m2">Byron's Assyrians sweep down "like the wolf on the fold", a simile that makes the enemy purely predatory, so their sudden death feels like divine justice;</span> <span class="m3">by contrast,</span> <span class="m4">Douglas forces the reader to look at the dead German soldier as a lover, insisting that "the lover and killer are mingled" in one body.</span> <span class="m5">Byron, writing a Biblical story for a Romantic audience, celebrates a God who fights for his people; Douglas, a soldier in the desert in 1943, cannot see the enemy as a wolf because he has seen the photograph in the man's pocket.</span></p></div>`);

const POEM=card("Writing about one poem (part b)","Paper 2 part (b): explore another Conflict poem (not printed). About 30 minutes.",
steps(["<b>Thesis</b>: how this poem presents the theme, and why it fits the question.","<b>Opening</b>: how the poem sets up the conflict (first lines, title).","<b>Turn</b>: the volta or shift; structure is where top marks hide.","<b>Ending</b>: what the final image leaves the reader with.","Throughout: form (sonnet? free verse? dramatic monologue?), sound (rhyme, rhythm, enjambment), and the poet's context."])+
st(["The title primes us to…","The poem pivots when…","The enjambment spills…","Form mirrors content:","The final image lingers because…"]));

const MOMENT=card("Part (b): explore another moment","Paper 1: An Inspector Calls. Choose a moment linked to the theme of part (a).",
steps(["Name the moment precisely (act, who is on stage, what happens).","Thesis: how this moment develops the theme from part (a).","2–3 six-move paragraphs: dialogue, stage directions, dramatic irony, entrances and exits.","Always say what the <b>audience</b> sees and feels: it's a play.","Finish with Priestley's purpose in 1945/46."])+
st(["Priestley's stage directions insist…","The dramatic irony sharpens…","The audience, knowing what Birling doesn't…","The doorbell's interruption…","For a 1945 audience…"]));

const CONCL=card("Conclusions that earn marks","Not a summary. One step further than your essay went.",
steps(["Restate your thesis in fresh words.","Show how the <b>ending</b> of the text resolves or refuses to resolve it.","End on the writer's purpose: what they want the reader to do, think or fear."])+
`<div class="ex"><p>Ultimately, Stevenson refuses to let Hyde be killed by anyone else: Jekyll's final confession is the only "ending" the novella allows. By denying us a hero, Stevenson leaves his Victorian readers with nowhere to stand except inside the mirror.</p></div>`);

const UPLIT=card("Upgrade your sentences","Swap the left for the right.",
up([["This quote shows that Birling is selfish.","The possessive \"his own\" exposes the narrow circle of Birling's concern."],
["Stevenson uses pathetic fallacy to create a mysterious atmosphere.","The fog hanging over \"the drowned city\" becomes a moral fog: London itself hides what its gentlemen do."],
["Romeo is in love with Juliet.","Romeo's love is immediately framed in religious language, turning Juliet into a \"saint\" and his desire into a kind of worship."],
["The poet feels sad about the war.","The flat, list-like syntax refuses consolation, as if grief has drained the poem of music."],
["In the 1800s people were very religious.","For readers who feared that Darwin had made God unnecessary, Hyde's \"ape-like\" body is a nightmare of what we might really be."]])+
`<p class="why">Verbs to replace "shows": exposes, betrays, undercuts, foreshadows, crystallises, reframes, destabilises, intensifies, subverts, critiques.</p>`);

/* ---------- LANGUAGE ---------- */
const ZOOM=card("Language analysis: the zoom paragraph","Paper 1 Q2 (8 marks, 10 min) and Paper 2 Q3 (12 marks, 15 min). Write 3 paragraphs for Q2, 3–4 for Q3.",
steps(["<b>Big effect</b>: what impression is the writer creating? (Name the feeling, not the device.)","<b>Evidence + method</b>: a short quote and the precise term (verb, metaphor, sibilance, superlative, semantic field).","<b>Zoom</b>: one word. Its connotations, its sound, its word class.","<b>Layer</b>: a second meaning or how it links to another word nearby (a pattern).","<b>Reader</b>: what we feel or picture, and why the writer wants it."])+
legend("Big effect","Evidence + method","Zoom","Layer","Reader")+
`<div class="ex"><p><b>Invented source line:</b> <i>The fog crept along the river, swallowing the lamps one by one until the bridge was only a rumour.</i></p>
<p><span class="m1">The writer makes the fog seem alive and hungry, as if the city is slowly being eaten.</span> <span class="m2">The verbs "crept" and "swallowing" personify it,</span> <span class="m3">and "swallowing" is especially unsettling: it suggests the lamps are not hidden but consumed, gone for good.</span> <span class="m4">"One by one" adds a patient, methodical rhythm, so the fog becomes a predator in no hurry, and the final metaphor of the bridge as "only a rumour" completes the pattern: solid things dissolve into hearsay.</span> <span class="m5">The reader is left disorientated, unsure what is real, which builds the eerie tension the opening needs.</span></p></div>`+
st(["The writer creates a sense of…","The verb … implies…","Connotations of …","Paired with …, this…","The reader is left…","Perhaps the writer wants…"]));

const STRUCT=card("Structure (Paper 1 Q3): the camera method","8 marks, 10 minutes. Think like a film director: where is the camera pointing, and when does it move?",
steps(["<b>Beginning</b>: what we focus on first and why (setting, character, a mystery).","<b>Shift</b>: where the focus moves (zoom in, zoom out, flashback, dialogue, a change in time or mood). Quote the moment of the shift.","<b>End</b>: where we end up and how it connects back to the beginning (cyclical? contrast? cliffhanger?).","For each, say <b>why</b>: what does it make the reader feel or want to know?"])+
st(["At the beginning, the writer focuses on…","The focus then shifts to…","This narrowing of focus…","The writer withholds…","The extract ends by…","This structural choice makes the reader…"])+
`<p class="why">Grade 9 move: talk about the <b>whole text</b> as a shape (a slow build, a sudden interruption, a circle) rather than listing what happens.</p>`);

const EVAL=card("Evaluation (Paper 1 Q4): agree, prove, judge","20 marks, 25 minutes. A student says something about the text; to what extent do you agree?",
steps(["<b>Thesis</b>: \"I largely agree: the writer makes… However…\" Engage with every part of the statement.","<b>Paragraph</b>: quote → method → effect → <b>evaluate</b> (how successfully? why does it work?).","Use evaluative verbs: \"convincingly\", \"skilfully\", \"subtly\", \"powerfully\", \"is most effective when…\".","Cover the whole section the question names, beginning to end.","Final sentence: your overall judgement."])+
`<div class="ex"><p>I agree that the writer makes the storm feel terrifying, but I'd argue its real power is that it seems almost deliberate. The waves "clawed" at the harbour wall, a verb that gives the sea hands and intent, so the danger feels personal rather than natural. This is most effective at the end, where the writer slows down into short, single-clause sentences: the reader's panic is controlled, made to wait, which is far more frightening than noise.</p></div>`);

const SUMM=card("Summary of differences (Paper 2 Q2): the inference sandwich","8 marks, 10 minutes. Only about what the sources say, not how they're written.",
steps(["<b>Difference</b>: one clear sentence about how the two things differ.","<b>Source A</b>: quote + what it implies (inference).","<b>Source B</b>: quote + what it implies.","<b>So what?</b>: what the difference tells us. Two or three of these."])+
`<div class="ex"><p>The two writers' schooldays could hardly feel more different. In Source A, the Victorian pupil sits "in silence for six hours", suggesting school was a test of endurance where children were controlled rather than taught. By contrast, the modern student in Source B "argues with" her teacher about a poem, implying that learning is now a conversation and that pupils are expected to have opinions. Together they suggest education has moved from obedience to independence.</p></div>`+
st(["Source A suggests…, whereas Source B implies…","This implies…","Perhaps this reflects…","Both…, but…"]));

const PERSP=card("Comparing perspectives (Paper 2 Q4)","16 marks, 20 minutes. Compare the writers' <b>attitudes</b> and <b>methods</b>.",
steps(["<b>Thesis</b>: both writers' views in one sentence each, and how they differ.","<b>Paragraph</b>: Writer A's attitude → method + quote → effect; pivot; Writer B's attitude → method + quote → effect.","Compare <b>methods</b> too: tone (sarcastic, nostalgic, outraged), structure, anecdote, statistics.","Context: what era each writer is in and how that shapes their view."])+
st(["Both writers feel…, but while A…, B…","A's tone is…, whereas B…","Where A relies on…, B…","This difference reflects…"]));

const Q5D=card("Paper 1 Q5: the five-shot structure","Description or story. 40 marks (24 content, 16 technical accuracy). 45 minutes: 5 planning, 35 writing, 5 checking. 450–650 words is plenty.",
steps(["<b>Shot 1: the hook image</b>. Start in the middle of a moment, one striking detail. No \"One day\".","<b>Shot 2: zoom</b>. Close in on something small (a hand, a crack, a smell) and make it mean something.","<b>Shot 3: shift</b>. A change in time, place or perspective: a flashback, a sound from outside, a new person.","<b>Shot 4: the turn</b>. A realisation, tension peaks, or the weather/mood changes.","<b>Shot 5: cyclical ending</b>. Return to the image from Shot 1, but changed. It shows control."])+
`<p class="why">Grade 9 control: a one-word paragraph once; a semicolon used properly; a colon to reveal; sentences that start differently (a verb, an adverb, a prepositional phrase); one extended metaphor that runs through the piece; no more than one or two adjectives before any noun.</p>`+
st(["Above, …","Somewhere beyond…","Silence.","Only then did…","It had been… since…","The same…, but now…"]));

const Q5V=card("Paper 2 Q5: the argument structure","Article, letter, speech, essay or leaflet giving your view. 40 marks. 45 minutes.",
steps(["<b>Hook</b>: an anecdote, a startling fact or a sharp rhetorical question.","<b>Your position</b>: clear and confident by the end of paragraph one.","<b>Argument 1</b>: the strongest point, with evidence (a statistic you invent responsibly, an expert, an example).","<b>Counter-argument</b>: \"Some will say… They have a point. But…\" Rebut it.","<b>Argument 2</b>: emotional appeal: who is affected, a human detail.","<b>Call to action</b>: what the reader should do; echo your opening hook."])+
`<p class="why">Get the form right: a letter needs \"Dear…\" and a sign-off; an article a headline (and maybe a subheading); a speech direct address (\"you\", \"we\") and signposting. Vary tone: one moment of humour or irony shows control.</p>`+
st(["Picture this:","Let's be honest:","Of course, some argue… Yet…","Consider…","It is not enough to…","So I ask you:"]));

const UPLANG=card("Upgrade your sentences","Swap the left for the right.",
up([["The writer uses a simile to describe the sea.","The simile \"like a beast\" turns the sea into something with appetite."],
["This makes the reader want to read on.","By withholding the stranger's name, the writer makes the reader complicit in the narrator's suspicion."],
["The writer uses lots of adjectives.","The accumulation of harsh adjectives makes the room feel crowded and airless."],
["Source A is negative and Source B is positive.","Where Source A's writer is weary and resigned, Source B's is almost evangelical."],
["It was a dark and scary night.","The night pressed against the window like something waiting to be let in."]]));

function render(){const host=document.getElementById("p-st");if(!host)return;
  if(!document.getElementById("st-css")){const s=document.createElement("style");s.id="st-css";s.textContent=css;document.head.appendChild(s)}
  const lit=host.dataset.kind==="lit";let parts,intro;
  if(lit){let P="1";try{P=(typeof PAPER!=="undefined"?PAPER:window.PAPER)||"1"}catch(e){}
    intro=`<p class="st-intro">PEEL gets you a grade 5 or 6. These structures are what top-band answers actually do: argue a concept, zoom into words, offer alternatives and tie everything to the writer's purpose. Each one has a worked example you can pull apart.</p>`;
    parts=P==="2"?[PARA6,THESIS,COMPARE,POEM,ESSAY,CONCL,UPLIT]:[PARA6,THESIS,COMPARE,MOMENT,ESSAY,CONCL,UPLIT];}
  else{const P=(window.LPAPER||"1");
    intro=`<p class="st-intro">A structure for every question on this paper, with a worked example and sentence starters. Learn the moves, then make them sound like you.</p>`;
    parts=P==="2"?[SUMM,ZOOM,PERSP,Q5V,UPLANG]:[ZOOM,STRUCT,EVAL,Q5D,UPLANG];}
  host.innerHTML=`<h2 style="margin-top:6px">Grade 9 answer structures</h2>`+intro+parts.join("");}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",render);else render();
})();

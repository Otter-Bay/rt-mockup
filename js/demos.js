/* Feature demos (Ken, Dec 23): a short screen-recording style introduction to each feature, on our painted backgrounds.
   - Plays by itself the first time the app opens (after the opening video). Any feature, or the whole tour, can be skipped.
   - After that a demo only runs when someone picks it: "Feature demos" on Home, or in Settings.
   - Each one starts with where to find the feature. If it lives in more than one place, every place is shown briefly.
   Pictures and button positions come from the real app: run  python3 tools/demo_shots.py  after a screen changes.
   LIVE = false: only links ending in ?opening show any of this. Set to true when Ken approves. */
(() => {
  const LIVE = false, W = window, PREVIEW = new URLSearchParams(location.search).has("opening");
  if (!LIVE && !PREVIEW) return;
  const ROOT = ((document.querySelector('link[href*="home.css"]') || {}).href || "").replace(/css\/home\.css.*$/, "");
  const APP = (W.EXAM || "RRT").toLowerCase(), NAME = { rrt: "CRT/RRT Ready", sds: "SDS Ready", rpsgt: "RPSGT Ready", cna: "CNA Ready" }[APP];
  const SHOT = `${ROOT}images/demos/${APP}/`, ART = ROOT + "images/art/", MAP = (m) => `${ROOT}images/worlds/${m}-map.webp`;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Each stop has a headline (h) and a plain explanation (p) of what the feature does and why it helps.
  // at = where it lives (picture.button, "Find it" words). shot = the numbered picture from tools/demo_shots.py. panel = a drawn chart.
  const O = W.EXAM_OUTLINE, big = O && O.tasks[O.big], toBin = () => { W.PAGE_ACTIONS.binhome({ dataset: {} }); S.page = "bin"; };
  const ALL = [
    { k: "welcome", t: "Welcome", map: "lifeline", hide: true, st: [{ panel: "welcome", h: `Welcome to ${NAME}`, p: "First we’ll show you how your exam is put together. Then we’ll show you how the app gets you ready for each part. Go at your own pace." }] },
    O && { k: "outline", t: "How your exam works", s: "What’s on it, and how much each part counts", icon: "key", map: "shallows", go: () => { S.page = "stats"; }, st: [
      { panel: "domains", h: `${O.doms.length} big parts, called domains`, p: `Everything on the exam falls into one of these. The percentage is about how much of the test comes from each.` },
      { panel: "tasks", h: "Each domain is made of tasks", p: `Tasks are the skills being tested. The biggest is <b>${big[0].toLowerCase().replace("pap", "PAP")}</b>, about ${O.pc(O.big)}%.` },
      { panel: "chain", h: "Topics are the subjects you study", p: "One topic can show up in several tasks. The exam outline gives no percentage for topics, so use them to pick what to study." },
      { at: "charts.tabs", find: "Progress, then See your charts", h: "See your scores the same way", p: "Switch between Domain, Task and Topic. A low score in a big part costs you the most, so start there." }] },
    { k: "practice", t: "Practice questions", s: "Learn from every answer", icon: "g-odd", map: "springfalls", go: () => { S.page = "quiz"; }, st: [
      { at: "home.keep", find: "Keep going, on Home", h: "Practice that learns with you", p: "Every question belongs to a task on your exam. Keep going mixes new questions with ones you’ve missed, so weak spots come back until you know them." },
      { at: "home.questions", also: "Questions, at the bottom", h: "Pick up where you left off", p: "This takes you back to the question you were on." },
      { shot: 2, h: "Decide, then tap Final", p: "Cross out choices you know are wrong, just like on test day. You can change your mind until you tap Final." },
      { shot: 3, h: "Find out why", p: "Right or wrong, you get the reason behind the answer and the study cards that go with it. Questions you miss go on your review list." }] },
    { k: "flash", t: "Flashcards", s: "Answer from memory", icon: "g-match", map: "goldencrossing", go: () => { S.page = "quiz"; }, st: [
      { at: "question.flash", find: "Flashcard, on any question", h: "No choices to lean on", p: "Spotting the right answer in a list is easier than remembering it. Flashcards hide the choices, so you practice pulling the answer from memory." },
      { at: "list.flash", also: "a topic in your Study List", h: "Or study one topic", p: "Go through the cards for just the topic you’re working on." },
      { shot: 2, h: "Be honest with yourself", p: "Partly and Missed it cards go on your review list and come back later. Get one right twice and it comes off." }] },
    { k: "guides", t: "Study guides", s: "Learn a topic before you’re tested on it", icon: "otter-lantern", map: "lamplight", go: toBin, st: [
      { at: "ways.guides", find: "Study guides and games, on Home", h: "Start here when a topic is new", p: "Each guide puts the facts you need for one topic on a single page, with its own painted place to help you remember it." },
      { at: "list.guide", also: "a topic in your Study List", h: "Saved topics have one too", p: "Add a topic to your Study List from any question, and its guide is waiting here." },
      { shot: 3, h: "Read it, then light the path", p: "A short quiz lights one lantern for each right answer. Light them all in one go to earn the badge." }] },
    { k: "games", t: "Games", s: "Make learning fun", icon: "g-boss", map: "bloodgas", go: toBin, st: [
      { at: "list.game", find: "Game, on a topic in your Study List", h: "Learning can be fun", p: "It’s easier to keep studying when you enjoy it. Games turn the same facts into quick challenges, so you get lots of practice without feeling like you’re drilling." },
      { shot: 1, h: "Different games, same facts", p: "Match, sort, fill in the blanks or build the table. Each one makes you remember the facts in a new way." },
      { shot: 2, h: "Beat the boss", p: "Every right answer wears the boss down. You’ll earn sand dollars, build streaks and win badges along the way." }] },
    { k: "jingles", t: "Jingles", s: "Why singing helps you remember", icon: "j-rap", map: "harborsong", go: toBin, st: [
      { at: "list.jingle", find: "Jingle, on a topic in your Study List", h: "Remember the alphabet song?", p: "A tune holds words in order, and rhythm gives each line a place to go. Remember one line and it leads you to the next. That’s the idea behind the jingle method." },
      { shot: 1, h: "Pick a sound you like", p: "Choose from sea shanty, chant, rap and more. A check mark means the style suits that kind of fact." },
      { shot: 2, h: "Sing it until it sticks", p: "Tunes help most once you know them well, so sing it about three times. Change the words or record your own voice. On test day, hum it in your head." }] },
    { k: "ask", t: "Ask", s: "Get unstuck fast", icon: "j-call", map: "firstlight", go: () => { S.page = "ask"; }, st: [
      { at: "home.ask", find: "Ask, at the top of Home", h: "Like having a tutor nearby", p: "Type a question or say it out loud. Answers come from our own reference library, not a web search." },
      { at: "question.ask", also: "the microphone on any question", h: "Stuck in the middle of a question?", p: "Look something up without losing your place." },
      { shot: 2, h: "A short answer, and the full card", p: "You get the direct answer first. Then you can listen to it, print it, or save it to your Study List." }] },
    { k: "head", t: "Measure the head in 3D", s: "Practice lead placement by hand", icon: "", map: "nighttide", go: () => W.PAGE_ACTIONS.openhead3d && W.PAGE_ACTIONS.openhead3d({ dataset: {} }), st: [
      { at: "ways.head", find: "Measure the head in 3D, on Home", h: "Hands-on, like in the lab", p: "Lead placement is hard to learn from a flat picture. Here you turn a real-looking head and do the measuring yourself." },
      { shot: 1, h: "Find, measure, mark", p: "Mark the four landmarks, pull the tape between them, and work out the 10 and 20 percent spots." },
      { shot: 2, h: "Then place the leads", p: "Each lead goes on a mark you made, so you can see how the measuring decides where it lands." }] },
    { k: "exam", t: "Exam mode", s: "Get used to test day", icon: "lock", map: "signalpoint", go: () => { S.page = "home"; }, st: [
      { at: "ways.exam", find: "Exam mode, on Home", h: "No surprises on test day", p: O ? `The real exam is ${O.items} questions in ${O.time}. Exam mode gets you used to the clock and to answering without help.` : "Get used to the clock and to answering without help." },
      { shot: 1, h: "Quiet and plain, like the real one", p: "No hints, no color, and no answers until you finish." },
      { shot: 2, h: "See how you’re improving", p: "Your score and time are compared with your last exam. Go back over any question to read why." }] },
    { k: "progress", t: "Your progress", s: "Know what to study next", icon: "sanddollar", map: "windward", go: () => { S.page = "stats"; }, st: [
      { at: "home.progress", find: "Progress, at the bottom of Home", h: "Stop guessing what to study", p: "The app weighs your scores against how much each part counts on the exam, then suggests what to work on next." },
      { at: "question.chart", also: "the chart button on any question", h: "Check it any time", p: "Your charts are one tap away while you practice." },
      { shot: 2, h: "Turn a weak spot into a practice set", p: "Tick the areas you want, choose how many questions, and start." }] },
  ].filter(Boolean);
  let D = null, LIST = [], box = null, run = 0, timer = 0;
  const ready = fetch(ROOT + "data/demos.json?v=" + (W.BUILD || "")).then((r) => r.json()).then((j) => { D = j[APP]; LIST = ALL.filter((f) => f.st.some((x) => x.panel) || D[f.k]); }).catch(() => {});
  const seen = () => { try { return localStorage.getItem("obDemosSeen"); } catch (e) { return "1"; } }, mark = () => { try { localStorage.setItem("obDemosSeen", "1"); } catch (e) {} };

  const scenes = (f) => f.st.filter((x) => !x.at || D.at[x.at]).map((x) => x.panel ? x : x.at ? { ...x, img: "at-" + x.at.split(".")[0], box: D.at[x.at] } : { ...x, img: `${f.k}-${x.shot}`, box: D[f.k][x.shot - 1] });
  // ---- drawn charts: how the exam is built
  const HUE = ["#0f766e", "#b4530b", "#4453c4", "#a61e4d", "#7c3a94"];
  const PANEL = {
    welcome: () => `<div class="pwel"><img src="${ART}otter-lantern.webp" alt=""></div>`,
    domains: () => `<div class="pnl"><div class="pnums"><div><b>${O.items}</b>questions</div><div><b>${O.scored}</b>are scored</div><div><b>${O.time.split(" ")[0]}</b>${O.time.split(" ")[1]}</div></div>
      <div class="pstack" aria-hidden="true">${O.doms.map((d, i) => `<i style="flex:${O.dom(d[0])};background:${HUE[i]}">${O.dom(d[0])}%</i>`).join("")}</div>
      <ul class="pdom">${O.doms.map((d, i) => `<li style="--h:${HUE[i]}"><b>${O.dom(d[0])}%</b><span><strong>${d[1]}</strong>${d[2]}</span></li>`).join("")}</ul>
      <p class="pnote">${O.items - O.scored} questions are being tried out and don’t count, but you can’t tell which. ${O.note ? O.note + " " : ""}${O.src}</p></div>`,
    tasks: () => { const mx = Math.max(...Object.keys(O.tasks).map(O.pc)); return `<div class="pnl" tabindex="0" role="region" aria-label="Every task and its share of the exam">${O.doms.map((d, i) => `<section style="--h:${HUE[i]}"><h3>${d[1]}<em>${O.dom(d[0])}%</em></h3><ul class="ptask">${Object.keys(O.tasks).filter((k) => k.split("-")[0] === d[0]).map((k) => `<li${k === O.big ? ' class="big"' : ""}><span>${O.tasks[k][0]}</span><i><u style="width:${O.pc(k) / mx * 100}%"></u></i><b>${O.pc(k)}%</b></li>`).join("")}</ul></section>`).join("")}<p class="pnote">Rounded, so they may not add up exactly. ${O.note && !O.pct ? O.note + " " : ""}${O.src}</p></div>`; },
    chain: () => `<div class="pnl pchain">${[["Domain", "a big part of the exam", O.eg[0], HUE[0]], ["Task", "a skill that gets tested", O.eg[1], HUE[2]], ["Topic", "a subject you study", O.eg[2], HUE[4]]].map((c, i) => `${i ? '<span class="parr" aria-hidden="true">↓</span>' : ""}<div style="--h:${c[3]};--w:${100 - i * 9}%"><em>${c[0]} <small>${c[1]}</small></em><b>${c[2]}</b></div>`).join("")}</div>`,
  };
  const $ = (s) => box.querySelector(s);
  // lean in on a point without showing past the edge of the screen
  const lean = (x, y, z) => { const c = (v) => Math.max(100 / z / 2, Math.min(100 - 100 / z / 2, v)); return `scale(${z}) translate(${(50 - c(x)).toFixed(2)}%, ${(50 - c(y)).toFixed(2)}%)`; };

  function shell(inner, label) {
    if (box) box.remove();
    box = document.createElement("div"); box.id = "obdemo"; box.className = "viewer"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", label); box.innerHTML = inner; document.body.appendChild(box);
    const b = box.querySelector("[data-first]"); if (b) b.focus({ preventScroll: true });
  }
  const close = () => { run++; clearTimeout(timer); if (box) box.remove(); box = null; };

  // The tour stops at every step and waits (Ken, Dec 23). Tap the gold button in the picture, tap the picture, or press Next.
  function play(list, tour) {
    run++; clearTimeout(timer);
    shell(`<div class="dbg"></div><div class="dtop"><div class="dbars">${list.map(() => "<i><b></b></i>").join("")}</div><button type="button" class="dx" data-d="all">${tour ? "Skip tour" : "Close"}</button></div>
      <div class="dstage"><div class="dhead"><h2></h2></div><div class="dpanel"></div><div class="dphone" data-d="tap"><div class="dcam"><img class="dimg" alt=""><i class="dring"></i><i class="dclick"></i></div><span class="dptr" aria-hidden="true"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M5 2l14 11-6.2.8L16.5 21l-3.3 1.4-3.5-7.2L5 19z" fill="#fff" stroke="#0b2036" stroke-width="1.7" stroke-linejoin="round"/></svg></span></div>
      <div class="dcap" aria-live="polite"><em></em><strong></strong><p></p></div></div>
      <div class="dctl"><button type="button" data-d="back">Back</button>${tour ? `<button type="button" data-d="skip">Skip this one</button>` : ""}<button type="button" class="dmain" data-d="next" data-first>Next</button></div>`, tour ? "Feature tour" : list[0].t + " demo");
    const all = list.map(scenes), bars = [...box.querySelectorAll(".dbars i")]; let n = 0, i = 0, id = 0;
    const later = (ms, fn) => { const k = id; setTimeout(() => { if (box && k === id && $(".dcam")) fn(); }, still ? 0 : ms); };
    const show = (fresh) => {
      id = ++run; const f = list[n], sc = all[n], s = sc[i], [x, y, w, h] = s.box || [0, 0, 0, 0], cx = x + w / 2, cy = y + h / 2, ring = $(".dring"), ptr = $(".dptr"), cam = $(".dcam");
      bars.forEach((b, j) => { b.firstChild.style.width = (j < n ? 100 : j > n ? 0 : (i + 1) / sc.length * 100) + "%"; });
      $("[data-d=back]").disabled = !n && !i; $("[data-d=next]").textContent = s.panel === "welcome" ? "Let’s go" : n === list.length - 1 && i === sc.length - 1 ? "Done" : "Next";
      if (fresh) { $(".dbg").style.backgroundImage = `url(${MAP(f.map)})`; $(".dhead h2").textContent = f.t; const d = $(".dhead"); d.classList.remove("in"); void d.offsetWidth; d.classList.add("in"); }
      ring.className = "dring"; ptr.classList.remove("on"); $(".dclick").className = "dclick"; cam.style.transform = "none";
      box.classList.toggle("haspanel", !!s.panel); box.classList.toggle("wel", s.panel === "welcome"); $(".dpanel").innerHTML = s.panel ? PANEL[s.panel]() : ""; if (s.img) $(".dimg").src = SHOT + s.img + ".webp";
      const sk = $("[data-d=skip]"); if (sk) sk.hidden = !!f.hide;
      $(".dcap em").innerHTML = s.find ? `<b>Find it:</b> ${s.find}` : s.also ? `<b>Also here:</b> ${s.also}` : ""; $(".dcap strong").textContent = s.h; $(".dcap p").innerHTML = s.p; $(".dcap").scrollTop = 0;
      const pn = $(".dpanel .pnl"), dp = $(".dpanel"), more = () => dp.classList.toggle("pmore", !!pn && pn.scrollHeight - pn.clientHeight - pn.scrollTop > 12); if (pn) pn.addEventListener("scroll", more, { passive: true }); requestAnimationFrame(more);
      const nx = sc[i + 1] || (all[n + 1] || [])[0]; if (nx && nx.img) new Image().src = SHOT + nx.img + ".webp";
      if (!s.box) return;
      later(450, () => { const z = still ? 1 : Math.max(1, Math.min(s.at ? 1.22 : 1.3, 95 / (w + 3))); cam.style.transform = z > 1 ? lean(cx, cy, z) : "none";
        ring.style.cssText = `left:${x - 1}%;top:${y - .6}%;width:${w + 2}%;height:${h + 1.2}%`; ring.classList.add("on"); Object.assign($(".dclick").style, { left: cx + "%", top: cy + "%" }); });
      later(1150, () => { const a = $(".dphone").getBoundingClientRect(), c = cam.getBoundingClientRect(); ptr.style.left = (c.left - a.left + c.width * (cx + Math.min(w * .28, 12)) / 100) + "px"; ptr.style.top = (c.top - a.top + c.height * cy / 100) + "px"; ptr.classList.add("on"); });
      later(1750, () => $(".dclick").classList.add("on"));
    };
    const end = () => { run++; tour ? theEnd() : pick(list[0]); };
    box._next = () => { if (i < all[n].length - 1) { i++; show(); } else if (n < list.length - 1) { n++; i = 0; show(true); } else end(); };
    box._back = () => { if (i) { i--; show(); } else if (n) { n--; i = all[n].length - 1; show(true); } if ($("[data-d=back]").disabled) $("[data-d=next]").focus(); };
    box._skip = () => { if (n < list.length - 1) { n++; i = 0; show(true); } else end(); };
    show(true);
  }

  function theEnd() { mark(); shell(`<div class="dbg" style="background-image:url(${MAP("lifeline")})"></div><div class="dcard"><img src="${ART}otter-lantern.webp" alt=""><h2>You’re ready to start</h2><p>Not sure where to begin? Tap <b>Keep going</b> on Home. To see any of this again, tap <b>Feature demos</b> on Home or in Settings.</p><button type="button" class="dmain" data-d="all" data-first>Start studying</button><button type="button" data-d="list">See a demo again</button></div>`, "End of the tour"); }
  function pick(done) {
    mark(); run++;
    shell(`<div class="dbg" style="background-image:url(${MAP("lamplight")})"></div><div class="dlist"><header><h2>Feature demos</h2><button type="button" class="dx" data-d="all">Close</button></header>
      ${done && done.go ? `<div class="ddone"><span>That was <b>${done.t}</b>.</span><button type="button" class="dmain" data-d="try" data-k="${done.k}" data-first>Try it now</button></div>` : ""}
      <p>Pick one. It waits for your tap at every step.</p><div class="dgrid">${LIST.filter((f) => !f.hide).map((f) => `<button type="button" data-d="one" data-k="${f.k}"><img src="${f.icon ? ART + f.icon + ".webp" : ROOT + "head3d/thumb.jpg"}" alt=""><span><b>${f.t}</b><small>${f.s}</small></span></button>`).join("")}</div>
      <button type="button" class="dall" data-d="tour">Play them all</button></div>`, "Feature demos");
  }
  const tour = () => ready.then(() => { if (D) play(LIST, true); });
  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-act=demos]"); if (o) { e.stopPropagation(); e.preventDefault(); if (W.S || typeof S !== "undefined") { S.settings = false; } render(); ready.then(() => { if (D) pick(); }); return; }
    const b = box && e.target.closest("#obdemo [data-d]"); if (!b) return; e.stopPropagation(); const a = b.dataset.d, f = LIST.find((x) => x.k === b.dataset.k);
    if (a === "all") { mark(); close(); } else if (a === "next" || a === "tap") box._next(); else if (a === "back") box._back(); else if (a === "skip") box._skip(); else if (a === "list") pick(); else if (a === "tour") play(LIST, true); else if (a === "one") play([f], false);
    else if (a === "try") { close(); f.go(); render(); }
  }, true);
  document.addEventListener("keydown", (e) => {
    if (!box) return; if (e.key === "Escape") { mark(); close(); return; }
    if (e.key === "Tab") { const F = [...box.querySelectorAll("button:not(:disabled)")], i = F.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === F.length - 1) { e.preventDefault(); F[e.shiftKey ? F.length - 1 : 0].focus(); } }
    if (e.key === "ArrowRight" && box._next) box._next(); if (e.key === "ArrowLeft" && box._back) box._back();
  }, true);

  const css = document.createElement("style");
  css.textContent = `#obdemo{position:fixed;inset:0;z-index:9000;overflow:hidden;background:#0b2036;color:#fff;font-family:var(--font,sans-serif);display:flex;flex-direction:column;padding:max(10px,env(safe-area-inset-top)) 14px max(12px,env(safe-area-inset-bottom));box-sizing:border-box}
#obdemo *{box-sizing:border-box}#obdemo h2{font-family:"Fredoka",var(--font,sans-serif);font-weight:700;line-height:1.1;margin:0}
#obdemo .dbg{position:absolute;inset:-12px;background-size:cover;background-position:50% 40%;filter:blur(2px) brightness(.62);transition:background-image .5s}
#obdemo>*:not(.dbg){position:relative}
#obdemo button{font:700 16px/1.2 var(--font,sans-serif);min-height:46px;padding:8px 18px;border-radius:23px;border:2px solid #fff;background:#0b2036b3;color:#fff;cursor:pointer}#obdemo .dmain{background:#ffd873;border-color:#ffd873;color:#3a2100}#obdemo :focus-visible{outline:3px solid #fff;outline-offset:3px}
.dtop{display:flex;align-items:center;gap:12px}.dbars{flex:1;display:flex;gap:4px}.dbars i{flex:1;height:5px;border-radius:3px;background:#ffffff59;overflow:hidden}.dbars b{display:block;height:100%;width:0;background:#ffd873;transition:width .4s}
#obdemo .dx{min-height:44px;padding:6px 14px;font-size:15px}
.dstage{flex:1;min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:10px;justify-items:center;padding:10px 0}
.dhead{text-align:center;text-shadow:0 2px 8px #0b2036}.dhead h2{font-size:clamp(24px,7vw,32px)}.dhead p{margin:3px 0 0;font-size:16px}
.dphone{position:relative;height:100%;max-width:100%;aspect-ratio:585/1020;border-radius:26px;overflow:hidden;background:#fff;box-shadow:0 0 0 6px #0b2036,0 0 0 8px #ffffff80,0 16px 40px #000a;transition:opacity .4s,transform .5s}
.dcam{position:absolute;inset:0;transition:transform .7s cubic-bezier(.4,0,.2,1)}.dimg{width:100%;height:100%;display:block;object-fit:cover}
.dring{position:absolute;border-radius:12px;border:4px solid #ffc933;opacity:0;transition:opacity .3s;pointer-events:none}.dring.on{opacity:1;box-shadow:0 0 0 2000px #0b203673,0 0 22px 6px #ffc933b3;animation:dring 1.1s ease-in-out infinite alternate}@keyframes dring{to{box-shadow:0 0 0 2000px #0b203673,0 0 30px 12px #ffc933e6}}
.dclick{position:absolute;width:44px;height:44px;margin:-22px;border-radius:50%;border:4px solid #ffc933;opacity:0}.dclick.on{animation:dclick .7s ease-out}@keyframes dclick{0%{opacity:1;transform:scale(.3)}100%{opacity:0;transform:scale(1.7)}}
.dptr{position:absolute;left:78%;top:88%;margin:-3px 0 0 -7px;opacity:0;transition:left .55s cubic-bezier(.4,0,.2,1),top .55s cubic-bezier(.4,0,.2,1),opacity .2s;filter:drop-shadow(0 3px 4px #0008);pointer-events:none}.dptr.on{opacity:1}
.dcap{width:min(100%,460px);height:206px;overflow:auto;display:flex;flex-direction:column;gap:6px;background:#fffdf9;color:#17323f;border-radius:18px;padding:14px 16px;box-shadow:0 8px 24px #0007}.dcap em{font-style:normal;align-self:flex-start;font-size:15px;line-height:1.3;background:#ffe29a;color:#3a2100;border-radius:10px;padding:4px 10px}.dcap em:empty{display:none}.dcap strong{font-family:"Fredoka",var(--font,sans-serif);font-size:21px;line-height:1.2}.dcap p{margin:0;font-size:16.5px;line-height:1.42}
.dpanel{display:none}#obdemo.haspanel .dphone{display:none}#obdemo.haspanel .dpanel{display:block;width:min(100%,460px);height:100%;min-height:0}#obdemo.haspanel:not(.wel) .dcap{height:auto;min-height:128px}
.dpanel{position:relative}.dpanel.pmore::after{content:"Scroll for more ↓";position:absolute;left:50%;bottom:10px;transform:translateX(-50%);background:#0b2036;color:#fff;font-size:14px;font-weight:700;border-radius:16px;padding:6px 14px;box-shadow:0 4px 14px #0006;pointer-events:none;white-space:nowrap}
.pwel{height:100%;display:grid;place-items:center}.pwel img{max-height:100%;max-width:78%;width:300px;min-height:0;object-fit:contain;filter:drop-shadow(0 12px 22px #0009)}#obdemo.wel .dhead{visibility:hidden}#obdemo.wel .dcap{height:auto;text-align:center;padding:20px}#obdemo.wel .dcap strong{font-size:27px}#obdemo.wel .dcap p{font-size:18px}
.pnl{height:100%;overflow:auto;background:#fffdf9;color:#17323f;border-radius:18px;padding:12px 14px;box-shadow:0 8px 24px #0007}.pnl ul{list-style:none;margin:0;padding:0}.pnote{margin:10px 0 0;font-size:14px;line-height:1.4;color:#4b5a62}
.pnums{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.pnums div{background:#eef4f6;border-radius:12px;padding:6px 4px;text-align:center;font-size:14px}.pnums b{display:block;font-size:25px;line-height:1.1;font-family:"Fredoka",var(--font,sans-serif)}
.pstack{display:flex;gap:2px;height:32px;border-radius:9px;overflow:hidden;margin:11px 0 8px}.pstack i{display:grid;place-items:center;color:#fff;font:700 14px var(--font,sans-serif);min-width:30px}
.pdom li{display:grid;grid-template-columns:58px 1fr;gap:8px;align-items:center;padding:6px 0;border-top:1px solid #e6ddd0}.pdom li:first-child{border:0}.pdom li>b{font-size:23px;color:var(--h);font-family:"Fredoka",var(--font,sans-serif)}.pdom strong{display:block;font-size:16.5px}.pdom span{font-size:15px;line-height:1.35}
.pnl section+section{margin-top:12px}.pnl h3{display:flex;justify-content:space-between;margin:0 0 4px;font-size:16.5px;color:var(--h);border-bottom:2px solid var(--h);padding-bottom:3px}.pnl h3 em{font-style:normal}
.ptask li{display:grid;grid-template-columns:minmax(0,1fr) 27% 40px;gap:8px;align-items:center;font-size:15px;line-height:1.25;padding:4px 6px;border-radius:8px}.ptask li.big{background:#ffe9b0;font-weight:700}.ptask i{height:11px;border-radius:6px;background:#e9e4da;overflow:hidden}.ptask u{display:block;height:100%;border-radius:6px;background:var(--h)}.ptask b{text-align:right}
.pchain{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:4px}.pchain div{width:var(--w);border:2px solid var(--h);border-left-width:9px;border-radius:14px;padding:10px 14px;background:#fff}.pchain em{font-style:normal;font-weight:700;color:var(--h);font-size:16px}.pchain small{font-weight:400;font-size:15px;color:#4b5a62}.pchain b{display:block;font-size:19px;line-height:1.25}.parr{font-size:22px;line-height:1;color:#4b5a62}
.dhead.in{animation:dhead .6s ease-out}.dphone{cursor:pointer}#obdemo button:disabled{opacity:.45;cursor:default}@keyframes dhead{from{opacity:0;transform:translateY(14px) scale(.96)}}
.dctl{display:flex;justify-content:center;gap:10px}.dctl button{flex:0 1 auto;min-width:84px;white-space:nowrap}.dctl .dmain{min-width:112px}
.dcard{margin:auto;max-width:400px;background:#fffdf9;color:#17323f;border-radius:24px;padding:22px 22px 24px;text-align:center;display:grid;gap:12px;justify-items:center}.dcard img{width:150px;height:150px}.dcard h2{font-size:28px}.dcard p{margin:0;font-size:17px;line-height:1.45}#obdemo .dcard button{width:100%}#obdemo .dcard button:not(.dmain){background:none;color:#17323f;border-color:#17323f}
#obdemo .dcard :focus-visible,#obdemo .dlist :focus-visible{outline-color:#17323f}
.dlist{margin:auto;width:min(100%,760px);max-height:100%;overflow:auto;background:#fffdf9;color:#17323f;border-radius:22px;padding:16px}.dlist header{display:flex;justify-content:space-between;align-items:center;gap:10px}.dlist h2{font-size:26px}#obdemo .dlist .dx,#obdemo .dall{background:none;color:#17323f;border-color:#17323f}.dlist p{margin:8px 0 12px;font-size:16px}
.dgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:9px}#obdemo .dgrid button{display:flex;align-items:center;gap:12px;text-align:left;border-radius:16px;border:2px solid #d9c9b8;background:#fff;color:#17323f;padding:9px 12px;min-height:74px}.dgrid img{width:54px;height:54px;object-fit:contain;flex:none;border-radius:10px}.dgrid b{display:block;font-size:17px}.dgrid small{font-weight:400;font-size:14px;color:#4b5a62}#obdemo .dall{width:100%;margin-top:12px}
.ddone{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;background:#fdeec2;border-radius:14px;padding:10px 14px;margin-top:10px;font-size:16px}
.way.demoway{grid-column:1/-1;flex-direction:row;align-items:center;gap:12px;min-height:72px}.way.demoway img{width:48px;height:48px}.way.demoway .arctext{display:flex;flex-direction:column;gap:2px}.way.demoway .arctext,.way.demoway b{color:#17323f;opacity:1}.way.demoway .arctext span{color:#4b5a62}
@media(min-width:860px) and (min-height:520px){.dstage{grid-template-columns:auto minmax(0,480px);grid-template-rows:1fr auto auto 1fr;column-gap:56px;justify-content:center;justify-items:start}.dphone{grid-row:1/5;grid-column:1}#obdemo.haspanel .dpanel{grid-row:1/5;grid-column:1;width:min(46vw,560px);align-self:center;height:auto;max-height:100%;display:flex}.pnl{height:auto;max-height:100%;width:100%;padding:18px 22px}.pchain{min-height:400px}.dhead{grid-row:2;grid-column:2;text-align:left}.dhead h2{font-size:40px}.dcap,#obdemo.haspanel:not(.wel) .dcap{grid-row:3;grid-column:2;width:100%;height:auto;min-height:220px;margin-top:8px;padding:20px 24px;gap:10px}.dcap em{font-size:16px}.dcap strong{font-size:27px}.dcap p{font-size:19px;line-height:1.5}#obdemo.wel .dcap{text-align:left}}
@media(max-height:700px) and (min-height:521px) and (max-width:859px){.dcap{height:196px;padding:11px 13px}.dcap strong{font-size:19px}.dcap p{font-size:16px;line-height:1.36}.dstage{gap:7px;padding:6px 0}}
@media(max-width:400px){.dctl{gap:7px}#obdemo .dctl button{padding:8px 12px;min-width:70px;font-size:15px}#obdemo .dctl .dmain{min-width:96px}}
@media(max-height:520px){.dstage{grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);column-gap:20px;justify-items:start}.dphone{grid-row:1/3;grid-column:1}#obdemo.haspanel .dpanel{grid-row:1/3;grid-column:1;width:48vw}.dhead{text-align:left}.dcap,#obdemo.haspanel:not(.wel) .dcap{width:100%;height:auto;min-height:0;max-height:100%}#obdemo.wel .dhead{display:none}#obdemo.wel .dcap{grid-row:1/3;grid-column:2;align-self:center;text-align:left}#obdemo.wel .dpanel{width:32vw}}
@media(prefers-reduced-motion:reduce){#obdemo *{animation:none!important;transition:none!important}.dring.on{box-shadow:0 0 0 2000px #0b203673}}`;
  document.head.appendChild(css);
  const tile = () => `<button type="button" class="way demoway" data-act="demos"><img src="${ART}otter-lantern.webp" alt=""><span class="arctext"><b>Feature demos</b><span>Quick looks at what the app can do</span></span></button>`;
  W.OB_DEMOS = { tour, pick: () => ready.then(() => pick()), tile, get state() { return { run }; } };
  if (typeof render === "function") render();
  if (LIVE && !PREVIEW && !seen() && !W.VET_MODE) setTimeout(tour, 600);
})();

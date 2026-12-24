/* Feature demos (Ken, Dec 23): a short screen-recording style introduction to each feature, on our painted backgrounds.
   - Plays by itself the first time the app opens (after the opening video). Any feature, or the whole tour, can be skipped.
   - After that a demo only runs when someone picks it: "Feature demos" on Home, or in Settings.
   - Each one starts with where to find the feature. If it lives in more than one place, every place is shown briefly.
   Pictures and button positions come from the real app: run  python3 tools/demo_shots.py  after a screen changes.
   LIVE = false: only links ending in ?opening show any of this. Set to true when Ken approves. */
(() => {
  const LIVE = false, W = window, PREVIEW = new URLSearchParams(location.search).has("opening");
  const SHOW = LIVE || PREVIEW;   // the tour and its Home tile. The "How many questions?" chooser at the bottom is for everyone.
  const ROOT = ((document.querySelector('link[href*="home.css"]') || {}).href || "").replace(/css\/home\.css.*$/, "");
  const APP = (W.EXAM || "RRT").toLowerCase(), NAME = { rrt: "CRT/RRT Ready", sds: "SDS Ready", rpsgt: "RPSGT Ready", cna: "CNA Ready" }[APP];
  const SHOT = `${ROOT}images/demos/${APP}/`, ART = ROOT + "images/art/", MAP = (m) => `${ROOT}images/worlds/${m}-map.webp`;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Order (Ken, Dec 23): talk first, then show. Exam pages show the explanation alone, and the numbers come in on the next tap.
  // Every feature starts with a page that only explains it (talk), followed by how it looks and works in the app.
  // Each stop has a headline (h) and a plain explanation (p) of what the feature does and why it helps.
  // at = where it lives (picture.button, "Find it" words). shot = the numbered picture from tools/demo_shots.py. panel = a drawn chart.
  const O = W.EXAM_OUTLINE, toBin = () => { W.PAGE_ACTIONS.binhome({ dataset: {} }); S.page = "bin"; };
  const ALL = [
    { k: "welcome", t: "Welcome", map: "lifeline", hide: true, st: [{ panel: "welcome", h: `Welcome to ${NAME}`, p: "First we’ll walk you through the real exam: how it’s laid out and what each part asks of you. Then we’ll show you how the app gets you ready for it. Go at your own pace." }] },
    O && { k: "outline", t: "How your exam works", s: "How it’s laid out, and what each part asks of you", icon: "key", map: "shallows", go: () => { S.page = "stats"; }, st: [
      ...O.lesson.flatMap((x, i) => [0, 1].map((data) => ({ panel: "lesson", x, n: i + 1, data }))),
      { at: "charts.tabs", ex: 1, find: "Progress, then See your charts", h: "Your scores match this layout", p: "Switch between Domain, Task and Topic to see how you’re doing on each part you just learned about." }] },
    { k: "practice", t: "Practice questions", s: "Learn from every answer", icon: "g-odd", map: "springfalls", go: () => { S.page = "quiz"; }, st: [
      { panel: "talk", h: "Practice questions", p: ["This is where you’ll spend most of your time.", "Every question is written for one task on your exam, so your practice follows the layout you just saw.", "The app remembers what you miss and brings it back, mixed in with new questions, until you know it.", "Every question tells you why the right choice is right."] },
      { at: "home.keep", find: "Start practicing, on Home", h: "You choose how many", p: "Tap it, then pick 20, 50, 100 or any number you like. Once you’ve answered some, it mixes in questions from your review list." },
      { at: "home.questions", also: "Questions, at the bottom", h: "Pick up where you left off", p: "This takes you back to the question you were on." },
      { shot: 2, h: "Decide, then tap Final", p: "Cross out choices you know are wrong, just like on test day. You can change your mind until you tap Final." },
      { shot: 3, h: "Find out why", p: "Right or wrong, you get the reason behind the answer and the study cards that go with it. Questions you miss go on your review list." }] },
    { k: "flash", t: "Flashcards", s: "Answer from memory", icon: "g-match", map: "goldencrossing", go: () => { S.page = "quiz"; }, st: [
      { panel: "talk", h: "Flashcards", p: ["In multiple choice, the answer is always on the screen. That’s a hint.", "A flashcard takes the hint away, so you have to come up with the answer yourself.", "That’s harder, and it helps you remember better than reading the answer again.", "They’re the same questions, so you can switch back and forth any time."] },
      { at: "question.flash", find: "Flashcard, on any question", h: "Turn any question into a card", p: "Tap Flashcard and the choices disappear. Say your answer, then flip the card to check it." },
      { at: "list.flash", also: "a topic in your Study List", h: "Or study one topic", p: "Go through the cards for just the topic you’re working on." },
      { shot: 2, h: "Be honest with yourself", p: "Partly and Missed it cards go on your review list and come back later. Get one right twice and it comes off." }] },
    { k: "guides", t: "Study guides", s: "Learn a topic before you’re tested on it", icon: "otter-lantern", map: "lamplight", go: toBin, st: [
      { panel: "talk", h: "Study guides", p: ["Questions show you what you don’t know. Study guides are where you learn it.", "Each guide covers one topic on one page, focused on what the exam is likely to ask.", "Every topic has its own painted place, so you have a picture to hang the facts on.", "A short quiz at the end checks whether it stuck."] },
      { at: "ways.guides", find: "Study guides and games, on Home", h: "Every guide in one place", p: "Open this and pick a topic. The games and jingles for that topic are in here too." },
      { at: "list.guide", also: "a topic in your Study List", h: "Saved topics have one too", p: "Add a topic to your Study List from any question, and its guide is waiting here." },
      { shot: 3, h: "Read it, then light the path", p: "A short quiz lights one lantern for each right answer. Light them all in one go to earn the badge." }] },
    { k: "games", t: "Games", s: "Make learning fun", icon: "g-boss", map: "bloodgas", go: toBin, st: [
      { panel: "talk", h: "Games", p: ["Studying for a big exam takes weeks. It’s easier to keep going when you enjoy it.", "Games aren’t a break from studying. Every move makes you remember a real fact from the study guide.", "You get lots of practice without feeling like you’re drilling.", "Play a few rounds and you’ll have gone over a topic many times."] },
      { at: "list.game", find: "Game, on a topic in your Study List", h: "Pick a topic, then Game", p: "Every topic in your Study List has its own set of games." },
      { shot: 1, h: "Different games, same facts", p: "Match, sort, fill in the blanks or build the table. Each one makes you remember the facts in a new way." },
      { shot: 2, h: "Beat the boss", p: "Every right answer wears the boss down. You’ll earn sand dollars, build streaks and win badges along the way." }] },
    { k: "jingles", t: "Jingles", s: "Why singing helps you remember", icon: "j-rap", map: "harborsong", go: toBin, st: [
      { panel: "talk", h: "Jingles", p: ["Think of the alphabet song. You learned it years ago, and you still know every letter in order.", "A tune keeps words in order, and the beat gives each line a place to go.", "Remember one line, and it leads you to the next.", "That helps most with lists, steps and numbers you have to know cold.", "You can’t bring notes into the exam, but you can hum in your head."] },
      { at: "list.jingle", find: "Jingle, on a topic in your Study List", h: "Pick a topic, then Jingle", p: "The app has already written one for you. You don’t need to be a singer." },
      { shot: 1, h: "Pick a sound you like", p: "Choose from sea shanty, chant, rap and more. A check mark means the style suits that kind of fact." },
      { shot: 2, h: "Sing it until it sticks", p: "Tunes help most once you know them well, so sing it about three times. Change the words or record your own voice. On test day, hum it in your head." }] },
    { k: "ask", t: "Ask", s: "Get unstuck fast", icon: "j-call", map: "firstlight", go: () => { S.page = "ask"; }, st: [
      { panel: "talk", h: "Ask", p: ["You’re in the middle of a question and hit a word you don’t know.", "If you stop to search the web, it’s easy to lose your place and your focus.", "Ask gives you one short answer, right here, from our own reference library.", "Then you go straight back to studying."] },
      { at: "home.ask", find: "Ask, at the top of Home", h: "Type it or say it", p: "Ask the way you’d ask a coworker. You don’t need the exact words." },
      { at: "question.ask", also: "the microphone on any question", h: "Stuck in the middle of a question?", p: "Look something up without losing your place." },
      { shot: 2, h: "A short answer, and the full card", p: "You get the direct answer first. Then you can listen to it, print it, or save it to your Study List." }] },
    { k: "head", t: "Measure the head in 3D", s: "Practice lead placement by hand", icon: "", map: "nighttide", go: () => W.PAGE_ACTIONS.openhead3d && W.PAGE_ACTIONS.openhead3d({ dataset: {} }), st: [
      { panel: "talk", h: "Measure the head in 3D", p: ["Lead placement is hard to learn from a flat picture. Heads are round, and each measurement depends on the one before it.", "So we made a head you can turn and measure.", "You find the landmarks, pull the tape, do the math and mark the spots, the way it’s done in the lab.", "Once you’ve worked out where a lead goes yourself, it’s easier to remember."] },
      { at: "ways.head", find: "Measure the head in 3D, on Home", h: "Open the 3D head", p: "Drag to turn it. A guide walks you through each measurement." },
      { shot: 1, h: "Find, measure, mark", p: "Mark the four landmarks, pull the tape between them, and work out the 10 and 20 percent spots." },
      { shot: 2, h: "Then place the leads", p: "Each lead goes on a mark you made, so you can see how the measuring decides where it lands." }] },
    { k: "exam", t: "Exam mode", s: "Get used to test day", icon: "lock", map: "signalpoint", go: () => { S.page = "home"; }, st: [
      { panel: "talk", h: "Exam mode", p: ["Knowing the material is one thing. Staying calm with a clock running is another, and it takes practice too.", "Exam mode takes away the help: no hints, and no answers until the end.", "The screen is plain, like the real test.", "Try it once you’ve studied for a while, so test day isn’t the first time you feel that pressure."] },
      { at: "ways.exam", find: "Exam mode, on Home", h: "Start a timed set", p: O ? `The real exam gives you ${O.time} for ${O.items} questions. Start with a shorter set and work up.` : "Start with a shorter set and work up." },
      { shot: 1, h: "Quiet and plain, like the real one", p: "No hints, no color, and no answers until you finish. Skip a question, come back to it, or change your answer, the way your real test lets you." },
      { shot: 2, ex: 1, h: "See how you’re improving", p: "Your score and time are compared with your last exam. Go back over any question to read why." }] },
    { k: "progress", t: "Your progress", s: "Know what to study next", icon: "sanddollar", map: "windward", go: () => { S.page = "stats"; }, st: [
      { panel: "talk", h: "Your progress", p: ["It’s tempting to keep studying what you already know. Your charts show you what you still need.", "They’re set up like your exam: domains, tasks and topics.", "The app looks at your score in each part and how much that part counts, then suggests what to work on next.", "That way, your study time goes where it can earn you the most points."] },
      { at: "home.progress", find: "Progress, at the bottom of Home", h: "Your charts are always here", p: "Tap Progress, then See your charts. The parts we suggest working on are marked in gold." },
      { at: "question.chart", also: "the chart button on any question", h: "Check it any time", p: "Your charts are one tap away while you practice." },
      { shot: 2, ex: 1, h: "Turn a weak spot into a practice set", p: "Tick the areas you want, choose how many questions, and start." }] },
  ].filter(Boolean);
  let D = null, LIST = [], box = null, run = 0, timer = 0;
  const ready = !SHOW ? Promise.resolve() : fetch(ROOT + "data/demos.json?v=" + (W.BUILD || "")).then((r) => r.json()).then((j) => { D = j[APP]; LIST = ALL.filter((f) => D[f.k] || !f.st.some((x) => x.shot)); }).catch(() => {});
  const seen = () => { try { return localStorage.getItem("obDemosSeen"); } catch (e) { return "1"; } }, mark = () => { try { localStorage.setItem("obDemosSeen", "1"); } catch (e) {} };

  const scenes = (f) => f.st.filter((x) => !x.at || D.at[x.at]).map((x) => x.panel ? x : x.at ? { ...x, img: "at-" + x.at.split(".")[0], box: D.at[x.at] } : { ...x, img: `${f.k}-${x.shot}`, box: D[f.k][x.shot - 1] });
  // ---- drawn charts: how the exam is built
  const HUE = ["#0f766e", "#b4530b", "#4453c4", "#a61e4d", "#7c3a94"];
  // Points phase in one at a time after the title (Ken, Dec 23), each after there's been time to read the one before.
  const points = (a) => `<ul class="dpts">${a.map((t) => `<li class="ph">${t}</li>`).join("")}</ul>`, lines = (t) => (t.match(/[^.?!]+[.?!]+/g) || [t]).map((x) => x.trim());
  const PANEL = {
    welcome: () => `<div class="pwel"><img src="${ART}otter-lantern.webp" alt=""></div>`,
    // a lesson page: the explanation leads, and the numbers sit in a smaller box after it
    talk: ({ h, p, f }) => `<article class="les talk" tabindex="0" style="--h:#17323f"><img src="${f.icon ? ART + f.icon + ".webp" : ROOT + "head3d/thumb.jpg"}" alt=""><div class="ltext"><h2>${h}</h2>${points(p)}</div></article>`,
    lesson: ({ x, n, data }) => { const di = O.doms.findIndex((d) => d[0] === x.d), hue = x.d ? HUE[di] : "#17323f";
      return `<article class="les${data ? " data" : ""}${x.does && Object.keys(x.does).length > 6 ? " many" : ""}" tabindex="0" style="--h:${hue}"><div class="ltext"><small class="lstep">How your exam works · ${n} of ${O.lesson.length}</small><h2>${x.h}</h2>${points(x.p)}
        ${x.does ? `<h3 class="ph">What you’ll be asked to handle</h3><dl>${Object.keys(x.does).map((k) => `<div class="ph"><dt>${O.tasks[k][0]}</dt><dd>${x.does[k]}</dd></div>`).join("")}</dl>` : ""}
        ${x.ask ? `<p class="lask ph"><b>It might sound like:</b> “${x.ask}”</p>` : ""}</div>
        ${data ? `<aside class="lev" aria-label="The numbers behind it" aria-live="polite">${EV[x.d ? "dom" : x.ev.t](x.ev || {}, x.d)}</aside>` : ""}</article>`; },
  };
  const bar = (name, v, mx, hue, end) => `<li><span>${name}</span><b>${end}</b><i><u style="width:${v / mx * 100}%;background:${hue}"></u></i></li>`;
  const WHOLE = O && O.ofs ? "Breadth" : "the exam";
  const EV = {
    tiles: (e) => `<h3>By the numbers</h3><ul class="lnum"><li><b>${O.items}</b> questions</li><li><b>${O.scored}</b> count toward your score</li><li><b>${O.items - O.scored}</b> are being tried out</li><li><b>${O.time}</b> to finish</li></ul>${e.split ? `<ul class="lbar">${e.split.map((r, i) => bar(r[0], r[1], 100, HUE[i], r[1])).join("")}</ul>` : ""}<p>${e.foot ? e.foot + " " : ""}${O.src}</p>`,
    doms: () => `<h3>Share of ${WHOLE}</h3><ul class="lbar">${O.doms.map((d, i) => bar(d[1], O.dom(d[0]), Math.max(...O.doms.map((q) => O.dom(q[0]))), HUE[i], O.dom(d[0]) + "%")).join("")}</ul><p>${O.src}</p>`,
    dom: (e, d) => { const K = Object.keys(O.tasks).filter((k) => k.split("-")[0] === d), mx = Math.max(...Object.keys(O.tasks).map(O.pc)); return `<h3><b class="lbig">${O.dom(d)}%</b> of ${WHOLE}</h3><ul class="lbar">${K.map((k) => bar(O.tasks[k][0], O.pc(k), mx, "var(--h)", O.pc(k) + "%")).join("")}</ul><p>Rounded. ${O.src}</p>`; },
    rows: (e) => `<h3>${e.title}</h3><ul class="lbar">${e.rows.map((r) => bar(r[0], r[1], e.rows[0][1], HUE[2], r[1])).join("")}</ul><p>Out of ${e.of} questions. ${e.foot} ${O.src}</p>`,
    chain: (e) => `<h3>One question’s labels</h3><div class="lchain">${[["Domain", HUE[0]], ["Task", HUE[2]], ["Topic", HUE[4]]].map((c, i) => `<div style="--h:${c[1]};margin-left:${i * 14}px"><small>${c[0]}</small><b>${e.eg[i]}</b></div>`).join("")}</div>`,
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
    shell(`<div class="dbg"></div><div class="dtop"><div class="dbars">${list.map(() => "<i><b></b></i>").join("")}</div><button type="button" class="dx" data-d="${tour ? "end" : "all"}">${tour ? "Skip tour" : "Close"}</button></div>
      <div class="dstage"><div class="dhead"><h2></h2></div><div class="dpanel"></div><div class="dphone" data-d="tap"><div class="dcam"><img class="dimg" alt=""><i class="dring"></i><i class="dclick"></i></div><span class="dex">Example scores</span><span class="dptr" aria-hidden="true"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M5 2l14 11-6.2.8L16.5 21l-3.3 1.4-3.5-7.2L5 19z" fill="#fff" stroke="#0b2036" stroke-width="1.7" stroke-linejoin="round"/></svg></span></div>
      <div class="dcap" aria-live="polite"><em></em><strong></strong><div class="dtx"></div></div></div>
      <div class="dctl"><button type="button" data-d="back">Back</button>${tour ? `<button type="button" data-d="skip">Skip this one</button>` : ""}<button type="button" class="dmain" data-d="next" data-first>Next</button></div>`, tour ? "Feature tour" : list[0].t + " demo");
    const all = list.map(scenes), bars = [...box.querySelectorAll(".dbars i")]; let n = 0, i = 0, id = 0;
    const later = (ms, fn) => { const k = id; setTimeout(() => { if (box && k === id && $(".dcam")) fn(); }, still ? 0 : ms); };
    const show = (fresh, back) => {
      id = ++run; const f = list[n], sc = all[n], s = sc[i], [x, y, w, h] = s.box || [0, 0, 0, 0], cx = x + w / 2, cy = y + h / 2, ring = $(".dring"), ptr = $(".dptr"), cam = $(".dcam");
      bars.forEach((b, j) => { b.firstChild.style.width = (j < n ? 100 : j > n ? 0 : (i + 1) / sc.length * 100) + "%"; });
      $("[data-d=back]").disabled = !n && !i; const label = s.panel === "welcome" ? "Let’s go" : s.panel === "talk" ? "Show me" : s.panel === "lesson" && !s.data ? (s.x.ev && s.x.ev.t === "chain" ? "Example" : "See the data") : n === list.length - 1 && i === sc.length - 1 ? "Done" : "Next";
      if (fresh) { $(".dbg").style.backgroundImage = `url(${MAP(f.map)})`; $(".dhead h2").textContent = f.t; const d = $(".dhead"); d.classList.remove("in"); void d.offsetWidth; d.classList.add("in"); }
      ring.className = "dring"; ptr.classList.remove("on"); $(".dclick").className = "dclick"; cam.style.transform = "none";
      box.classList.toggle("haspanel", !!s.panel); $(".dex").hidden = !s.ex; box.classList.toggle("wel", s.panel === "welcome"); box.classList.toggle("lesson", s.panel === "lesson" || s.panel === "talk"); const was = s.data && $(".les") ? $(".les").scrollTop : 0; $(".dpanel").innerHTML = s.panel ? PANEL[s.panel]({ ...s, f }) : ""; if (s.img) $(".dimg").src = SHOT + s.img + ".webp";
      const sk = $("[data-d=skip]"); if (sk) sk.hidden = !!f.hide;
      $(".dcap em").innerHTML = s.find ? `<b>Find it:</b> ${s.find}` : s.also ? `<b>Also here:</b> ${s.also}` : ""; $(".dcap strong").textContent = s.h || ""; $(".dcap .dtx").innerHTML = s.panel === "talk" || !s.p ? "" : points(lines(s.p)); $(".dcap").scrollTop = 0; const ev = $(".lev");
      if (ev) { const L = $(".les"); L.scrollTop = was; const lr = L.getBoundingClientRect(), er = ev.getBoundingClientRect(); if (er.bottom > lr.bottom && ev.offsetWidth > lr.width * .7) L.scrollTo({ top: L.scrollTop + er.top - lr.top - 12, behavior: still ? "auto" : "smooth" }); }
      const pn = $(".dpanel .les"), dp = $(".dpanel"), more = () => dp.classList.toggle("pmore", !!pn && pn.scrollHeight - pn.clientHeight - pn.scrollTop > 12); if (pn) pn.addEventListener("scroll", more, { passive: true }); requestAnimationFrame(more);
      const nx = sc[i + 1] || (all[n + 1] || [])[0]; if (nx && nx.img) new Image().src = SHOT + nx.img + ".webp";
      // title first, then the points
      const wait = back || s.data || still ? [] : [...box.querySelectorAll(s.panel && s.panel !== "welcome" ? ".les .ph" : ".dcap .ph")], page = !!$(".les"), btn = $("[data-d=next]"), sc0 = $(".les");
      let own = false; if (sc0) ["wheel", "touchmove", "keydown"].forEach((t) => sc0.addEventListener(t, () => { own = true; }, { passive: true }));
      const fin = () => { box._all = null; btn.textContent = label; dp.classList.remove("phasing"); more(); };
      wait.forEach((e) => e.classList.add("wait")); let t = 750;
      wait.forEach((e, j) => { later(t, () => { if (!e.classList.contains("wait")) return; e.classList.remove("wait"); e.classList.add("in");
          if (sc0 && !own) { const l = sc0.getBoundingClientRect(), q = e.getBoundingClientRect(); if (q.bottom > l.bottom - 14) sc0.scrollBy({ top: q.bottom - l.bottom + 60, behavior: "smooth" }); }
          if (j === wait.length - 1) fin(); });
        t += e.tagName === "H3" ? 500 : Math.max(e.tagName === "DIV" ? 1000 : 1300, e.textContent.split(/\s+/).length * 240 + 500); });
      if (wait.length && page) { btn.textContent = "Show all"; dp.classList.add("phasing"); box._all = () => { wait.forEach((e) => { if (e.classList.contains("wait")) { e.classList.remove("wait"); e.classList.add("in"); } }); fin(); }; } else fin();
      if (!s.box) return;
      later(450, () => { const z = still ? 1 : Math.max(1, Math.min(s.at ? 1.22 : 1.3, 95 / (w + 3))); cam.style.transform = z > 1 ? lean(cx, cy, z) : "none";
        ring.style.cssText = `left:${x - 1}%;top:${y - .6}%;width:${w + 2}%;height:${h + 1.2}%`; ring.classList.add("on"); Object.assign($(".dclick").style, { left: cx + "%", top: cy + "%" }); });
      later(1150, () => { const a = $(".dphone").getBoundingClientRect(), c = cam.getBoundingClientRect(); ptr.style.left = (c.left - a.left + c.width * (cx + Math.min(w * .28, 12)) / 100) + "px"; ptr.style.top = (c.top - a.top + c.height * cy / 100) + "px"; ptr.classList.add("on"); });
      later(1750, () => $(".dclick").classList.add("on"));
    };
    const end = () => { run++; tour ? theEnd() : pick(list[0]); };
    box._next = () => { if (box._all) { box._all(); return; } if (i < all[n].length - 1) { i++; show(); } else if (n < list.length - 1) { n++; i = 0; show(true); } else end(); };
    box._back = () => { if (i) { i--; show(false, true); } else if (n) { n--; i = all[n].length - 1; show(true, true); } if ($("[data-d=back]").disabled) $("[data-d=next]").focus(); };
    box._skip = () => { if (n < list.length - 1) { n++; i = 0; show(true); } else end(); };
    show(true);
  }

  // ---- the ending (Ken, Dec 23): bring them into the app and help them choose how to start
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`, group = (q) => q.tgroup || "", shuf = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
  const isNew = (i) => !(typeof ST !== "undefined" && ST[QS[i].id]), freshFirst = (a) => { const m = shuf(a); return m.filter(isNew).concat(m.filter((i) => !isNew(i))); };
  // only questions that can be opened (the preview adds chart-only entries marked demo)
  const ALL_IX = () => QS.map((_, i) => i).filter((i) => !QS[i].demo), SAMPLE = () => QS.some((q) => q.demo) || QS.length < 100;
  const subjects = () => { const m = {}; ALL_IX().forEach((i) => { const g = group(QS[i]); if (g) (m[g] = m[g] || []).push(i); }); return Object.keys(m).sort((a, b) => a.localeCompare(b)).map((g) => ({ g, ix: m[g] })); };
  const guidesFor = (ix) => { const have = new Set(W.OB_GUIDES && W.OB_GUIDES.mine ? W.OB_GUIDES.mine() : []), c = {}; ix.forEach((i) => (QS[i].scales || []).forEach((k) => { if (have.has(k)) c[k] = (c[k] || 0) + 1; })); return Object.keys(c).sort((a, b) => c[b] - c[a]).slice(0, 4); };
  const launch = (set, mode) => { mark(); close(); S.intro = false; S.settings = false; S.askSet = false; S.set = set; S.mode = mode; newRun(); S.page = "quiz"; render(); };
  const row = (d, icon, t, p, extra) => `<button type="button" class="srow${extra || ""}" ${d}>${icon ? `<img src="${ART}${icon}.webp" alt="">` : ""}<span><b>${t}</b><small>${p}</small></span><i aria-hidden="true">›</i></button>`;
  const sheet = (map, title, inner, label, back) => shell(`<div class="dbg" style="background-image:url(${MAP(map)})"></div><div class="dlist dstart"><header>${back ? `<button type="button" class="dx" data-d="${back}">${back === "all" ? "Close" : "Back"}</button>` : ""}<h2>${title}</h2></header>${inner}</div>`, label);
  function theEnd() { mark(); run++; sheet("lifeline", "How do you want to start?", `<p>Pick a first step. You can change your mind any time.</p>
      ${row('data-d="scratch" data-first', "otter-lantern", "Start from scratch", "Not sure where you stand? Take a mix of questions from across the whole exam. You’ll see what you already know and what to work on.", " hot")}
      ${row('data-d="subjects"', "g-odd", "Pick a subject", "Already know what gives you trouble? Go straight to it with a study guide, questions or flashcards.")}
      ${row('data-d="home"', "key", "Look around first", "Go to Home and explore. Tap <b>Start practicing</b> when you’re ready.")}
      <p class="sfoot">To see any of the tour again, tap <b>Feature demos</b> on Home or in Settings.</p>`, "Choose how to start"); }
  // Start from scratch: how many questions, mixed in the real exam's proportions
  // Nothing is picked for them (Ken, Dec 23). The last number they chose is remembered.
  const MAXQ = 2000; let HOW = 0, CTX = {};
  const lastHow = () => { try { return +localStorage.getItem("obHowMany") || 0; } catch (e) { return 0; } };
  const mins = (n) => { const m = Math.max(1, Math.round(n * parseInt(O.time, 10) * 60 / O.items)), h = Math.floor(m / 60), r5 = Math.round(m % 60 / 5) * 5; return m < 60 ? `about ${m} minute${m === 1 ? "" : "s"}` : `about ${plural(r5 === 60 ? h + 1 : h, "hour")}${r5 && r5 !== 60 ? ` ${r5} minutes` : ""}`; };
  const timed = () => CTX.mode === "exam" && W.OB_EXAMDAY, pace = () => { if (timed()) return ""; const m = mins(HOW); return `${m[0].toUpperCase() + m.slice(1)} at the real exam’s pace.`; };
  const allowed = () => timed() ? `<p class="hallow"><b>You’ll have ${W.OB_EXAMDAY.words(W.OB_EXAMDAY.limitFor(SAMPLE() ? Math.min(HOW, ALL_IX().length) : HOW))}${SAMPLE() && HOW > ALL_IX().length ? ` for the ${ALL_IX().length} sample questions` : ""}.</b> That’s the real exam’s time per question.</p>` : "";
  const mixView = () => { if (!HOW) return ""; if (CTX.ix) return `<h3>Your ${plural(HOW, "question")}</h3>${allowed()}<p>All on ${CTX.name.toLowerCase()}. ${pace()}</p>`;
    const c = O.split(HOW), dom = (d) => Object.keys(c).filter((k) => k.split("-")[0] === d).reduce((a, k) => a + c[k], 0), mx = Math.max(...O.doms.map((d) => dom(d[0]))) || 1, miss = Object.keys(c).filter((k) => !c[k]).length;
    return `<h3>Your ${plural(HOW, "question")}</h3>${allowed()}<ul class="lbar">${O.doms.map((d, i) => bar(d[1], dom(d[0]), mx, HUE[i], dom(d[0]))).join("")}</ul><p>${pace()}${miss ? ` A set this size can’t reach every task. ${HOW < 50 ? "50 or more covers more of them." : "A bigger set covers more of them."}` : " Every task on the exam is included."}</p>`; };
  const goText = () => `Start ${plural(HOW, "question")}`, pool = () => CTX.ix || ALL_IX();
  // ctx: { mode: "exam" } for a timed set, { name, ix } for one subject, back: where Back goes (a screen here, or "all" to close)
  function howMany(ctx) { run++; CTX = ctx || {}; const exam = CTX.mode === "exam", top = CTX.ix ? CTX.ix.length : MAXQ, l = lastHow(); HOW = l && l <= top ? l : 0;
    const N = [...new Set(CTX.ix ? [20, 50, 100].filter((n) => n < top).concat(top) : [20, 50, 100, O.items, 200])].sort((a, b) => a - b), rev = typeof RL !== "undefined" && ALL_IX().some((i) => RL[QS[i].id]);
    const says = CTX.ix ? [`Every question will be on ${CTX.name.toLowerCase()}.`, "Pick a size, or type any number."] : [exam ? "The clock counts down, and the exam ends when it reaches zero. You can pause it. Answers wait until the end." : "", "They’ll be mixed like the real exam, with questions from every domain.", "Each part gets its proper share, so big parts of the exam get more questions.", `There are ${O.bank} questions in the bank, so you can come back for a fresh set any time.`, rev && !exam ? "We’ll mix in some from your review list, too." : ""].filter(Boolean);
    sheet(exam ? "signalpoint" : "goldencrossing", "How many questions?", `<ul class="dpts">${says.map((t) => `<li>${t}</li>`).join("")}</ul>
      <div class="hnum" role="group" aria-label="How many questions">${N.map((n, i) => `<button type="button" data-d="num" data-n="${n}" aria-pressed="${HOW === n}"${i ? "" : " data-first"}><b>${n}</b>${CTX.ix ? (n === top ? "<small>all of them</small>" : "") : n === O.items ? "<small>like the real exam</small>" : n === 20 ? "<small>quick check</small>" : ""}</button>`).join("")}</div>
      <label class="hown" for="obhow"><span>Or type any number</span><input id="obhow" type="number" inputmode="numeric" min="1" max="${top}" placeholder="Any"${N.includes(HOW) || !HOW ? "" : ` value="${HOW}"`}></label>
      <div class="lev hmix" aria-live="polite"${HOW ? "" : " hidden"}>${mixView()}</div>
      ${SAMPLE() && !CTX.ix ? `<p class="sfoot">This preview has only ${ALL_IX().length} sample questions, so a set tops out at ${ALL_IX().length}.</p>` : ""}
      <button type="button" class="dmain hgo" data-d="go"${HOW ? "" : " disabled"}>${HOW ? goText() : "Pick a number to start"}</button>`, "How many questions", CTX.back || "all"); }
  const setHow = (n, typed) => { HOW = Math.max(0, Math.min(CTX.ix ? CTX.ix.length : MAXQ, Math.floor(n || 0))); box.querySelectorAll("[data-d=num]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.n === HOW))); if (!typed) $("#obhow").value = "";
    const g = $(".hgo"); g.disabled = !HOW; $(".hmix").hidden = !HOW; $(".hmix").innerHTML = mixView(); g.textContent = HOW ? goText() : "Pick a number to start"; };
  document.addEventListener("input", (e) => { if (box && e.target.id === "obhow") setHow(+e.target.value, true); });
  function subjectList() { run++; sheet("windward", "Pick a subject", `<p>Which one do you want to work on?${SAMPLE() ? " This preview has only 20 sample questions, so most subjects have just one or two. The finished app will have the full set." : ""}</p><div class="dgrid sgrid">${subjects().map((x, i) => { const n = guidesFor(x.ix).length; return row(`data-d="subject" data-g="${i}"${i ? "" : " data-first"}`, "", x.g, plural(x.ix.length, "question") + (n ? " · " + plural(n, "study guide") : "")); }).join("")}</div>`, "Pick a subject", "start"); }
  function subjectPage(i) { run++; const x = subjects()[i], gs = guidesFor(x.ix), n = x.ix.length, many = n > 20 ? "Pick how many you want" : "";
    sheet("lamplight", x.g, `${gs.length ? `<h3>Learn it first</h3><p>A good place to start if this is new to you.</p>${gs.map((k, j) => row(`data-d="guide" data-k="${k}"${j ? "" : " data-first"}`, j ? "" : "otter-lantern", W.SCALES[k].title, "Study guide", j ? "" : " hot")).join("")}` : ""}
      <h3>${gs.length ? "Or test yourself" : "Test yourself"}</h3>${row(`data-d="quiz" data-g="${i}"${gs.length ? "" : " data-first"}`, "g-odd", "Practice questions", many ? `${many}, with the answer explained each time` : `${plural(n, "question")}, with the answer explained each time`)}${row(`data-d="cards" data-g="${i}"`, "g-match", "Flashcards", many ? `${many}, with no choices to lean on` : `${plural(n, "card")}, with no choices to lean on`)}`, x.g, "subjects"); }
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
    if (a === "all") { if (!box.querySelector(".hnum")) mark(); close(); } else if (a === "next" || a === "tap") box._next(); else if (a === "back") box._back(); else if (a === "skip") box._skip(); else if (a === "list") pick(); else if (a === "tour") play(LIST, true); else if (a === "one") play([f], false);
    else if (a === "end" || a === "start") theEnd(); else if (a === "subjects") subjectList(); else if (a === "subject") subjectPage(+b.dataset.g); else if (a === "scratch") howMany({ back: "start" }); else if (a === "num") setHow(+b.dataset.n); else if (a === "go" && !QS.length) {   // slow internet: hold the tap until the questions arrive, so they get the set they picked (found by the app checks, Dec 24)
      b.disabled = true; b.textContent = "Loading questions…"; const at = run, t = setInterval(() => {
        if (at !== run || !b.isConnected) return clearInterval(t);
        if (QS.length) { clearInterval(t); b.disabled = false; b.click(); } else if (S.loadError) { clearInterval(t); b.textContent = "Couldn’t load the questions. Check your connection."; } }, 100);
    }
    else if (a === "go") { try { localStorage.setItem("obHowMany", HOW); } catch (x) {} launch(CTX.ix ? freshFirst(CTX.ix).slice(0, HOW) : W.OB_MIX(Math.min(HOW, ALL_IX().length), ALL_IX()), CTX.mode || "study"); } else if (a === "quiz" || a === "cards") { const x = subjects()[+b.dataset.g], mode = a === "quiz" ? "study" : "flash"; if (x.ix.length > 20) howMany({ name: x.g, ix: x.ix, mode, back: "subjects" }); else launch(freshFirst(x.ix), mode); }
    else if (a === "home") { close(); S.page = "home"; render(); } else if (a === "guide") { const k = b.dataset.k; close(); W.PAGE_ACTIONS.sgopen({ dataset: { k } }); render(); }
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
.dcap{order:1}.dphone{order:2}#obdemo.wel .dcap{order:3}#obdemo.wel .dpanel{order:2}#obdemo.wel .dstage{grid-template-rows:auto minmax(0,1fr) auto}.dstage{flex:1;min-height:0;display:grid;grid-template-rows:auto auto minmax(0,1fr);gap:10px;justify-items:center;padding:10px 0}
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
#obdemo.lesson .dhead,#obdemo.lesson .dcap{display:none}#obdemo.lesson .dstage{display:block}#obdemo.haspanel.lesson .dpanel{width:min(100%,1120px);height:100%;margin:0 auto;display:block}
.les{height:100%;overflow:auto;background:#fffdf9;color:#17323f;border-radius:18px;padding:16px 16px 44px;box-shadow:0 8px 24px #0007}.les ul,.les dl{list-style:none;margin:0;padding:0}
.ph.wait{opacity:0}.ph.in{animation:lin .5s ease-out}.dpanel.phasing::after{display:none}.dpts{display:grid;gap:9px}.dpts li{position:relative;padding-left:24px;font-size:17px;line-height:1.45}.dpts li::before{content:"";position:absolute;left:4px;top:.52em;width:9px;height:9px;border-radius:50%;background:var(--h,#0f766e)}.dcap ul{list-style:none;margin:0;padding:0}.dcap .dpts{gap:6px}.dcap .dpts li{font-size:16.5px;line-height:1.38;padding-left:20px}.dcap .dpts li::before{left:2px;width:8px;height:8px}#obdemo.wel .dcap .dpts{text-align:left}#obdemo.wel .dcap .dpts li{font-size:18px}
.lev{animation:lin .55s ease-out}@keyframes lin{from{opacity:0;transform:translateY(16px)}}.talk>img{display:block;width:104px;height:104px;object-fit:contain;margin:4px auto 10px;border-radius:16px}
.lstep{display:block;font-size:14px;font-weight:700;color:#4b5a62;margin-bottom:4px}#obdemo .ltext h2{font-size:25px;line-height:1.15;color:var(--h);margin-bottom:8px}.ltext p{font-size:17px;line-height:1.5;margin:0 0 10px}.ltext h3{font-size:17px;margin:14px 0 4px}
.ltext dl div{padding:7px 0 7px 12px;border-left:4px solid var(--h);margin-bottom:6px}.ltext dt{font-weight:700;font-size:16.5px;line-height:1.3}.ltext dd{margin:0;font-size:16px;line-height:1.35}.ltext .lask{background:#fdeec2;border-radius:12px;padding:10px 13px;margin-top:12px}
.lev{margin-top:16px;background:#eef4f6;border-radius:14px;padding:12px 14px}.lev h3{margin:0 0 8px;font-size:16px}.lbig{font-size:28px;color:var(--h);font-family:"Fredoka",var(--font,sans-serif)}.lev p{margin:10px 0 0;font-size:14px;line-height:1.4;color:#43525b}
.lbar li{display:grid;grid-template-columns:1fr auto;gap:2px 10px;font-size:15px;line-height:1.3;padding:4px 0}.lbar i{grid-column:1/3;height:7px;border-radius:4px;background:#d6e0e4;overflow:hidden}.lbar u{display:block;height:100%;border-radius:4px}
.lev p.hallow{margin:0 0 10px;font-size:15.5px;color:#17323f}.lnum{margin-bottom:8px!important}.lnum li{font-size:15.5px;padding:3px 0}.lnum b{font-size:19px;font-family:"Fredoka",var(--font,sans-serif)}
.lchain div{border:2px solid var(--h);border-left-width:8px;border-radius:11px;background:#fff;padding:7px 11px;margin-bottom:7px}.lchain small{display:block;font-size:14px;color:var(--h);font-weight:700}.lchain b{font-size:16px}
.dhead.in{animation:dhead .6s ease-out}.dphone{cursor:pointer}#obdemo button:disabled{opacity:.45;cursor:default}@keyframes dhead{from{opacity:0;transform:translateY(14px) scale(.96)}}
.dctl{display:flex;justify-content:center;gap:10px}.dctl button{flex:0 1 auto;min-width:84px;white-space:nowrap}.dctl .dmain{min-width:112px}
.dcard{margin:auto;max-width:400px;background:#fffdf9;color:#17323f;border-radius:24px;padding:22px 22px 24px;text-align:center;display:grid;gap:12px;justify-items:center}.dcard img{width:150px;height:150px}.dcard h2{font-size:28px}.dcard p{margin:0;font-size:17px;line-height:1.45}#obdemo .dcard button{width:100%}#obdemo .dcard button:not(.dmain){background:none;color:#17323f;border-color:#17323f}
#obdemo .dcard :focus-visible,#obdemo .dlist :focus-visible{outline-color:#17323f}
.dlist{margin:auto;width:min(100%,760px);max-height:100%;overflow:auto;background:#fffdf9;color:#17323f;border-radius:22px;padding:16px}.dlist header{display:flex;justify-content:space-between;align-items:center;gap:10px}.dlist h2{font-size:26px}#obdemo .dlist .dx,#obdemo .dall{background:none;color:#17323f;border-color:#17323f}.dlist p{margin:8px 0 12px;font-size:16px}
.dgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:9px}#obdemo .dgrid button{display:flex;align-items:center;gap:12px;text-align:left;border-radius:16px;border:2px solid #d9c9b8;background:#fff;color:#17323f;padding:9px 12px;min-height:74px}.dgrid img{width:54px;height:54px;object-fit:contain;flex:none;border-radius:10px}.dgrid b{display:block;font-size:17px}.dgrid small{font-weight:400;font-size:14px;color:#4b5a62}#obdemo .dall{width:100%;margin-top:12px}
.dstart h2{flex:1}.dstart h3{margin:16px 0 4px;font-size:18px}.dstart h3+p{margin-top:0}.dstart .sfoot{font-size:15px;margin:12px 0 2px;color:#43525b}
#obdemo .srow{display:flex;align-items:center;gap:14px;width:100%;text-align:left;border-radius:18px;border:2px solid #d9c9b8;background:#fff;color:#17323f;padding:13px 14px;margin-top:10px;min-height:64px}#obdemo .srow.hot{background:#fdeec2;border-color:#e0a92e}.srow img{width:68px;height:68px;object-fit:contain;flex:none}.srow span{flex:1}.srow b{display:block;font-size:19px;line-height:1.25}.srow small b{display:inline;font-size:inherit}.srow small{display:block;font-weight:400;font-size:16px;line-height:1.4;color:#43525b;margin-top:2px}.srow i{font-style:normal;font-size:28px;line-height:1;color:#8a6a12}.dstart .dpts{list-style:none;margin:10px 0 14px;padding:0;gap:7px}.dstart .dpts li{font-size:17px;--h:#0f766e}
.hnum{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:8px}#obdemo .hnum button{border-radius:14px;border:2px solid #d9c9b8;background:#fff;color:#17323f;min-height:66px;padding:6px 4px;display:flex;flex-direction:column;align-items:center;justify-content:center}#obdemo .hnum button[aria-pressed=true]{background:#17323f;border-color:#17323f;color:#fff}.hnum b{font-size:22px}.hnum small{font-size:14px;font-weight:400;line-height:1.2}
.hown{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:12px 0;font-size:17px;font-weight:700}#obhow{width:130px;min-height:50px;border:2px solid #b9a893;border-radius:12px;padding:6px 12px;font:700 20px var(--font,sans-serif);color:#17323f;background:#fff;text-align:center}.hmix{margin-top:0;animation:none}.hmix[hidden]{display:none}.hmix ul{list-style:none;margin:0;padding:0}#obdemo .hmix p{margin:8px 0 0;font-size:15px}.hmix h3{margin:0 0 6px!important}#obdemo .hgo{position:sticky;bottom:0;z-index:2;box-shadow:0 0 0 8px #fffdf9;width:100%;margin-top:14px;font-size:18px;min-height:52px}#obdemo .hgo:disabled{opacity:1;background:#ece5d8;border-color:#ece5d8;color:#5c5346}
.sgrid .srow{margin-top:0!important}.sgrid .srow b{font-size:17px}.sgrid .srow small{font-size:15px}
.dex{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);background:#ffd873;color:#3a2100;font-size:15px;font-weight:700;padding:6px 14px;border-radius:16px;white-space:nowrap;box-shadow:0 3px 10px #0006}.dex[hidden]{display:none}
.ddone{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;background:#fdeec2;border-radius:14px;padding:10px 14px;margin-top:10px;font-size:16px}
.way.demoway{grid-column:1/-1;flex-direction:row;align-items:center;gap:12px;min-height:72px}.way.demoway img{width:48px;height:48px}.way.demoway .arctext{display:flex;flex-direction:column;gap:2px}.way.demoway .arctext,.way.demoway b{color:#17323f;opacity:1}.way.demoway .arctext span{color:#4b5a62}
@media(min-width:860px) and (min-height:521px){.dstage,#obdemo.wel .dstage{grid-template-columns:minmax(0,500px) auto;grid-template-rows:1fr auto auto 1fr;column-gap:60px;justify-content:center;justify-items:start}.dhead{grid-row:2;grid-column:1;text-align:left}.dhead h2{font-size:40px}.dcap,#obdemo.haspanel:not(.wel) .dcap{grid-row:3;grid-column:1;width:100%;height:auto;min-height:220px;margin-top:8px;padding:22px 26px;gap:12px}.dphone{grid-row:1/5;grid-column:2}#obdemo.wel .dpanel{grid-row:1/5;grid-column:2;width:min(34vw,380px);align-self:center;height:auto}.dcap em{font-size:16px}.dcap strong{font-size:29px}.dcap .dpts li{font-size:20px;line-height:1.45;padding-left:26px}.dcap .dpts{gap:10px}.les .dpts li{font-size:19px;padding-left:28px}.many .dpts li{font-size:18px}.les .dpts{gap:11px}.many .dpts{gap:6px}#obdemo.wel .dcap{text-align:left}#obdemo.wel .dcap strong{font-size:36px}#obdemo.wel .dcap p{font-size:20px}
#obdemo.haspanel.lesson .dpanel{display:flex;align-items:center}.les{height:auto;max-height:100%;width:min(100%,784px);margin:0 auto;padding:26px 34px 22px;transition:width .4s}.les.data{width:min(100%,1120px);display:grid;grid-template-columns:minmax(0,716px) 300px;gap:36px;align-items:start}.les.talk{display:grid;grid-template-columns:150px minmax(0,1fr);gap:30px;align-items:center}.talk>img{width:150px;height:150px;margin:0}.many .ltext dl{grid-template-columns:repeat(3,1fr)}.lev{margin-top:0;padding:16px 18px}#obdemo .ltext h2{font-size:34px;margin-bottom:12px}.ltext p{font-size:19px}.ltext p:last-child{margin-bottom:0}.many .ltext p{font-size:18px;margin-bottom:7px}.ltext dl{display:grid;grid-template-columns:1fr 1fr;gap:4px 18px}.ltext dl div{margin:0}}
@media(max-height:700px) and (min-height:521px) and (max-width:859px){.dcap{height:196px;padding:11px 13px}.dcap strong{font-size:19px}.dcap p{font-size:16px;line-height:1.36}.dstage{gap:7px;padding:6px 0}}
@media(max-width:400px){.dctl{gap:7px}#obdemo .dctl button{padding:8px 12px;min-width:70px;font-size:15px}#obdemo .dctl .dmain{min-width:96px}}
@media(max-height:520px){.dstage,#obdemo.wel .dstage{grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto minmax(0,1fr);column-gap:20px;justify-items:start}.dphone{grid-row:1/3;grid-column:2}.dhead{text-align:left}.dcap,#obdemo.haspanel:not(.wel) .dcap{grid-row:2;grid-column:1;width:100%;height:auto;min-height:0;max-height:100%}#obdemo.wel .dhead{display:none}#obdemo.wel .dcap{grid-row:1/3;grid-column:1;align-self:center;text-align:left}#obdemo.wel .dpanel{grid-row:1/3;grid-column:2;width:30vw}.les.data{display:grid;grid-template-columns:minmax(0,1fr) 230px;gap:20px;align-items:start}.lev{margin-top:0}.les.talk{display:grid;grid-template-columns:90px minmax(0,1fr);gap:18px;align-items:center}.talk>img{width:90px;height:90px;margin:0}}
@media(prefers-reduced-motion:reduce){#obdemo *{animation:none!important;transition:none!important}.dring.on{box-shadow:0 0 0 2000px #0b203673}}`;
  document.head.appendChild(css);
  const tile = () => `<button type="button" class="way demoway" data-act="demos"><img src="${ART}otter-lantern.webp" alt=""><span class="arctext"><b>Feature demos</b><span>Quick looks at what the app can do</span></span></button>`;
  if (O) W.OB_START = { open: (ctx) => howMany(ctx) };
  if (SHOW) W.OB_DEMOS = { tour, pick: () => ready.then(() => pick()), tile, get state() { return { run }; } };
  if (typeof render === "function") render();
  if (LIVE && !PREVIEW && !seen() && !W.VET_MODE) setTimeout(tour, 600);
})();

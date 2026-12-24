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
  // at: where to find it [place.button, words]. say: one line per picture.
  const ALL = [
    { k: "practice", t: "Practice questions", s: "Study with the answer explained", icon: "g-odd", map: "springfalls", at: [["home.keep", "Tap Keep going on Home"], ["home.questions", "Or tap Questions"]],
      say: ["Pick the answer you think is right.", "Tap Final when you’re sure.", "See right away if you got it, and why."], go: () => { S.page = "quiz"; } },
    { k: "flash", t: "Flashcards", s: "Same questions, no choices to lean on", icon: "g-match", map: "goldencrossing", at: [["question.flash", "Tap Flashcard on any question"], ["list.flash", "Or on a topic in your Study List"]],
      say: ["Say the answer in your head first.", "Flip the card, then rate yourself."] },
    { k: "guides", t: "Study guides", s: "One painted map for each topic", icon: "otter-lantern", map: "lamplight", at: [["ways.guides", "Tap Study guides and games on Home"], ["list.guide", "Or open a topic in your Study List"]],
      say: [null, "Choose a topic.", "Read the short guide, then light the path with a quiz."], go: () => { W.PAGE_ACTIONS.binhome({ dataset: {} }); S.page = "bin"; } },
    { k: "games", t: "Games", s: "Learn the facts by playing", icon: "g-boss", map: "bloodgas", at: [["list.game", "Tap Game on a topic in your Study List"]],
      say: ["Pick a game. They all use the same facts.", "Right answers beat the boss and earn a badge."], go: () => { W.PAGE_ACTIONS.binhome({ dataset: {} }); S.page = "bin"; } },
    { k: "jingles", t: "Jingles", s: "Sing it and it sticks", icon: "j-rap", map: "harborsong", at: [["list.jingle", "Tap Jingle on a topic in your Study List"]],
      say: ["Pick a style you like.", "Press play and sing along. Change any line you want."], go: () => { W.PAGE_ACTIONS.binhome({ dataset: {} }); S.page = "bin"; } },
    { k: "ask", t: "Ask", s: "Answers from our reference library", icon: "j-call", map: "firstlight", at: [["home.ask", "Tap Ask at the top of Home"], ["question.ask", "Or the microphone on any question"]],
      say: ["Type your question, or say it out loud.", "Get the answer, with a card you can save."], go: () => { S.page = "ask"; } },
    { k: "head", t: "Measure the head in 3D", s: "Your own tape, red pencil and leads", icon: "", map: "nighttide", at: [["ways.head", "Tap Measure the head in 3D on Home"]],
      say: ["Pull the tape, do the math and mark the scalp.", "Then place each lead on your own marks."], go: () => W.PAGE_ACTIONS.openhead3d && W.PAGE_ACTIONS.openhead3d({ dataset: {} }) },
    { k: "exam", t: "Exam mode", s: "Timed, like the real test", icon: "lock", map: "signalpoint", at: [["ways.exam", "Tap Exam mode on Home"]],
      say: ["The clock runs, and answers wait until the end.", "Then see your score and what to review."] },
    { k: "progress", t: "Your progress", s: "See what to work on next", icon: "sanddollar", map: "windward", at: [["home.progress", "Tap Progress at the bottom"], ["question.chart", "Or the chart button on any question"]],
      say: ["Open your charts.", "Find your weak spots and practice just those."], go: () => { S.page = "stats"; } },
  ];
  let D = null, LIST = [], box = null, run = 0, timer = 0, paused = false, resume = null;
  const ready = fetch(ROOT + "data/demos.json?v=" + (W.BUILD || "")).then((r) => r.json()).then((j) => { D = j[APP]; LIST = ALL.filter((f) => D[f.k]); }).catch(() => {});
  const seen = () => { try { return localStorage.getItem("obDemosSeen"); } catch (e) { return "1"; } }, mark = () => { try { localStorage.setItem("obDemosSeen", "1"); } catch (e) {} };

  // ---- one demo = a list of scenes: the places it lives, then the steps
  const scenes = (f) => {
    const out = f.at.filter(([p]) => D.at[p]).map(([p, words], i) => ({ img: `at-${p.split(".")[0]}`, box: D.at[p], words, where: i ? "Also here" : "Find it here", ms: 2600 }));
    D[f.k].forEach((b, i) => { if (f.say[i]) out.push({ img: `${f.k}-${i + 1}`, box: b, tap: !!b, words: f.say[i], ms: Math.max(3200, f.say[i].split(" ").length * 330 + 900) }); });
    return out; };
  const $ = (s) => box.querySelector(s);
  const wait = (ms, id) => new Promise((ok) => { let left = ms, t0 = Date.now(); const go = () => { t0 = Date.now(); timer = setTimeout(() => ok(id === run), left); }; resume = () => go(); box._hold = () => { clearTimeout(timer); left -= Date.now() - t0; }; if (paused) { left = ms; } else go(); });
  // lean in on a point without showing past the edge of the screen
  const lean = (x, y, z) => { const c = (v) => Math.max(100 / z / 2, Math.min(100 - 100 / z / 2, v)); return `scale(${z}) translate(${(50 - c(x)).toFixed(2)}%, ${(50 - c(y)).toFixed(2)}%)`; };

  function shell(inner, label) {
    if (box) box.remove();
    box = document.createElement("div"); box.id = "obdemo"; box.className = "viewer"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", label); box.innerHTML = inner; document.body.appendChild(box);
    const b = box.querySelector("[data-first]"); if (b) b.focus({ preventScroll: true });
  }
  const close = () => { run++; clearTimeout(timer); paused = false; resume = null; if (box) box.remove(); box = null; };

  async function play(list, tour) {
    const id = ++run; paused = false;
    shell(`<div class="dbg"></div><div class="dtop"><div class="dbars">${list.map((f) => `<i data-k="${f.k}"><b></b></i>`).join("")}</div><button type="button" class="dx" data-d="all">${tour ? "Skip tour" : "Close"}</button></div>
      <div class="dstage"><div class="dhead"><h2></h2><p></p></div><div class="dphone"><div class="dcam"><img class="dimg" alt=""><i class="dring"></i><i class="dclick"></i></div><span class="dptr" aria-hidden="true"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M5 2l14 11-6.2.8L16.500 21l-3.300 1.400-3.500-7.200L5 19z" fill="#fff" stroke="#0b2036" stroke-width="1.700" stroke-linejoin="round"/></svg></span></div>
      <div class="dcap" aria-live="polite"><em></em><span></span></div></div>
      <div class="dctl"><button type="button" data-d="pause" data-first aria-pressed="false">Pause</button><button type="button" class="dmain" data-d="next">${tour ? "Skip this one" : "Skip"}</button></div>`, tour ? "Feature tour" : list[0].t + " demo");
    const bars = [...box.querySelectorAll(".dbars i")];
    for (let n = 0; n < list.length; n++) {
      const f = list[n], sc = scenes(f), total = sc.reduce((a, s) => a + s.ms, 0) + 1300; let skipThis = false;
      box._skip = () => { skipThis = true; clearTimeout(timer); if (paused) toggle(false); box._go && box._go(); };
      const step = (ms) => Promise.race([wait(ms, id), new Promise((ok) => { box._go = () => ok(id === run); })]);
      bars.forEach((b, i) => { b.className = i < n ? "done" : i === n ? "now" : ""; }); if (bars[n]) bars[n].style.setProperty("--ms", total + "ms");
      $(".dbg").style.backgroundImage = `url(${MAP(f.map)})`; $(".dhead h2").textContent = f.t; $(".dhead p").textContent = f.s;
      sc.concat(list[n + 1] ? scenes(list[n + 1]).slice(0, 1) : []).forEach((s) => { new Image().src = SHOT + s.img + ".webp"; });
      // title card
      box.classList.add("title"); $(".dcap em").textContent = ""; $(".dcap span").textContent = ""; $(".dimg").src = SHOT + sc[0].img + ".webp"; $(".dcam").style.transform = "none"; $(".dring").className = "dring"; $(".dptr").className = "dptr";
      if (!(await step(1300))) return; box.classList.remove("title");
      for (const s of sc) {
        if (skipThis) break;
        const [x, y, w, h] = s.box || [0, 0, 0, 0], cx = x + w / 2, cy = y + h / 2, ring = $(".dring"), ptr = $(".dptr"), cam = $(".dcam"), im = $(".dimg");
        ring.className = "dring"; ptr.classList.remove("on"); $(".dclick").className = "dclick"; cam.style.transform = "none";
        im.src = SHOT + s.img + ".webp"; $(".dcap em").textContent = s.where || ""; $(".dcap").classList.toggle("where", !!s.where); $(".dcap span").textContent = s.words;
        if (!(await step(still ? 30 : 500))) return; if (skipThis) break;
        if (s.box) {
          const z = still ? 1 : Math.max(1, Math.min(s.where ? 1.22 : 1.3, 95 / (w + 3))); cam.style.transform = z > 1 ? lean(cx, cy, z) : "none";
          ring.style.cssText = `left:${x - 1}%;top:${y - .6}%;width:${w + 2}%;height:${h + 1.2}%`; if (s.where) ring.classList.add("on");
          Object.assign($(".dclick").style, { left: cx + "%", top: cy + "%" });
          if (!(await step(still ? 30 : 560))) return; if (skipThis) break;
          const a = $(".dphone").getBoundingClientRect(), c = cam.getBoundingClientRect(); ptr.style.left = (c.left - a.left + c.width * (cx + Math.min(w * .28, 12)) / 100) + "px"; ptr.style.top = (c.top - a.top + c.height * cy / 100) + "px"; ptr.classList.add("on");
          if (!(await step(620))) return; if (skipThis) break;
          $(".dclick").classList.add("on"); if (!s.where) ring.classList.add("on");
          if (!(await step(s.ms - 1680))) return;
        } else { if (!(await step(s.ms - 500))) return; }
      }
    }
    if (id !== run) return;
    tour ? theEnd() : pick(list[0]);
  }
  const toggle = (on) => { paused = on; const b = box && $("[data-d=pause]"); if (b) { b.textContent = on ? "Play" : "Pause"; b.setAttribute("aria-pressed", on); } box.classList.toggle("paused", on); if (on) box._hold && box._hold(); else resume && resume(); };

  function theEnd() { mark(); shell(`<div class="dbg" style="background-image:url(${MAP("lifeline")})"></div><div class="dcard"><img src="${ART}otter-lantern.webp" alt=""><h2>You’re ready to start</h2><p>Want to see one again? Tap <b>Feature demos</b> on Home, or in Settings, anytime.</p><button type="button" class="dmain" data-d="all" data-first>Start studying</button><button type="button" data-d="list">See a demo again</button></div>`, "End of the tour"); }
  function pick(done) {
    mark(); run++;
    shell(`<div class="dbg" style="background-image:url(${MAP("lamplight")})"></div><div class="dlist"><header><h2>Feature demos</h2><button type="button" class="dx" data-d="all">Close</button></header>
      ${done && done.go ? `<div class="ddone"><span>That was <b>${done.t}</b>.</span><button type="button" class="dmain" data-d="try" data-k="${done.k}" data-first>Try it now</button></div>` : ""}
      <p>Pick one to watch. Each takes about 15 seconds.</p><div class="dgrid">${LIST.map((f) => `<button type="button" data-d="one" data-k="${f.k}"><img src="${f.icon ? ART + f.icon + ".webp" : ROOT + "head3d/thumb.jpg"}" alt=""><span><b>${f.t}</b><small>${f.s}</small></span></button>`).join("")}</div>
      <button type="button" class="dall" data-d="tour">Play them all</button></div>`, "Feature demos");
  }
  const tour = () => ready.then(() => { if (D) play(LIST, true); });
  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-act=demos]"); if (o) { e.stopPropagation(); e.preventDefault(); if (W.S || typeof S !== "undefined") { S.settings = false; } render(); ready.then(() => { if (D) pick(); }); return; }
    const b = box && e.target.closest("#obdemo [data-d]"); if (!b) return; e.stopPropagation(); const a = b.dataset.d, f = LIST.find((x) => x.k === b.dataset.k);
    if (a === "all") { mark(); close(); } else if (a === "next") box._skip(); else if (a === "pause") toggle(!paused); else if (a === "list") pick(); else if (a === "tour") play(LIST, true); else if (a === "one") play([f], false);
    else if (a === "try") { close(); f.go(); render(); }
  }, true);
  document.addEventListener("keydown", (e) => {
    if (!box) return; if (e.key === "Escape") { mark(); close(); return; }
    if (e.key === "Tab") { const F = [...box.querySelectorAll("button")], i = F.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === F.length - 1) { e.preventDefault(); F[e.shiftKey ? F.length - 1 : 0].focus(); } }
    if (e.key === "ArrowRight" && box._skip) box._skip();
  }, true);

  const css = document.createElement("style");
  css.textContent = `#obdemo{position:fixed;inset:0;z-index:9000;overflow:hidden;background:#0b2036;color:#fff;font-family:var(--font,sans-serif);display:flex;flex-direction:column;padding:max(10px,env(safe-area-inset-top)) 14px max(12px,env(safe-area-inset-bottom));box-sizing:border-box}
#obdemo *{box-sizing:border-box}#obdemo h2{font-family:"Fredoka",var(--font,sans-serif);font-weight:700;line-height:1.1;margin:0}
#obdemo .dbg{position:absolute;inset:-12px;background-size:cover;background-position:50% 40%;filter:blur(2px) brightness(.62);transition:background-image .5s}
#obdemo>*:not(.dbg){position:relative}
#obdemo button{font:700 16px/1.2 var(--font,sans-serif);min-height:46px;padding:8px 18px;border-radius:23px;border:2px solid #fff;background:#0b2036b3;color:#fff;cursor:pointer}#obdemo .dmain{background:#ffd873;border-color:#ffd873;color:#3a2100}#obdemo :focus-visible{outline:3px solid #fff;outline-offset:3px}
.dtop{display:flex;align-items:center;gap:12px}.dbars{flex:1;display:flex;gap:4px}.dbars i{flex:1;height:5px;border-radius:3px;background:#ffffff59;overflow:hidden}.dbars b{display:block;height:100%;width:0;background:#ffd873}.dbars .done b{width:100%}.dbars .now b{animation:dbar var(--ms) linear forwards}#obdemo.paused .dbars b{animation-play-state:paused}@keyframes dbar{to{width:100%}}
#obdemo .dx{min-height:44px;padding:6px 14px;font-size:15px}
.dstage{flex:1;min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:10px;justify-items:center;padding:10px 0}
.dhead{text-align:center;text-shadow:0 2px 8px #0b2036}.dhead h2{font-size:clamp(24px,7vw,32px)}.dhead p{margin:3px 0 0;font-size:16px}
.dphone{position:relative;height:100%;max-width:100%;aspect-ratio:585/1020;border-radius:26px;overflow:hidden;background:#fff;box-shadow:0 0 0 6px #0b2036,0 0 0 8px #ffffff80,0 16px 40px #000a;transition:opacity .4s,transform .5s}
.dcam{position:absolute;inset:0;transition:transform .7s cubic-bezier(.4,0,.2,1)}.dimg{width:100%;height:100%;display:block;object-fit:cover}
.dring{position:absolute;border-radius:12px;border:4px solid #ffc933;opacity:0;transition:opacity .3s;pointer-events:none}.dring.on{opacity:1;box-shadow:0 0 0 2000px #0b203699,0 0 22px 6px #ffc933b3;animation:dring 1.1s ease-in-out infinite alternate}@keyframes dring{to{box-shadow:0 0 0 2000px #0b203699,0 0 30px 12px #ffc933e6}}
.dclick{position:absolute;width:44px;height:44px;margin:-22px;border-radius:50%;border:4px solid #ffc933;opacity:0}.dclick.on{animation:dclick .7s ease-out}@keyframes dclick{0%{opacity:1;transform:scale(.3)}100%{opacity:0;transform:scale(1.7)}}
.dptr{position:absolute;left:78%;top:88%;margin:-3px 0 0 -7px;opacity:0;transition:left .55s cubic-bezier(.4,0,.2,1),top .55s cubic-bezier(.4,0,.2,1),opacity .2s;filter:drop-shadow(0 3px 4px #0008);pointer-events:none}.dptr.on{opacity:1}
.dcap{width:min(100%,440px);min-height:98px;display:flex;flex-direction:column;justify-content:center;gap:4px;text-align:center;background:#0b2036e6;border-radius:16px;padding:9px 14px;font-size:18px;line-height:1.35;font-weight:700}.dcap em{font-style:normal;font-size:14px;color:#ffd873}.dcap em:empty{display:none}
#obdemo.title .dcap{visibility:hidden}#obdemo.title .dphone{opacity:.25;transform:scale(.94)}#obdemo.title .dhead{animation:dhead .5s ease-out}@keyframes dhead{from{opacity:0;transform:translateY(14px) scale(.96)}}
.dctl{display:flex;justify-content:center;gap:10px}.dctl button{min-width:128px}
.dcard{margin:auto;max-width:400px;background:#fffdf9;color:#17323f;border-radius:24px;padding:22px 22px 24px;text-align:center;display:grid;gap:12px;justify-items:center}.dcard img{width:150px;height:150px}.dcard h2{font-size:28px}.dcard p{margin:0;font-size:17px;line-height:1.45}#obdemo .dcard button{width:100%}#obdemo .dcard button:not(.dmain){background:none;color:#17323f;border-color:#17323f}
#obdemo .dcard :focus-visible,#obdemo .dlist :focus-visible{outline-color:#17323f}
.dlist{margin:auto;width:min(100%,760px);max-height:100%;overflow:auto;background:#fffdf9;color:#17323f;border-radius:22px;padding:16px}.dlist header{display:flex;justify-content:space-between;align-items:center;gap:10px}.dlist h2{font-size:26px}#obdemo .dlist .dx,#obdemo .dall{background:none;color:#17323f;border-color:#17323f}.dlist p{margin:8px 0 12px;font-size:16px}
.dgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:9px}#obdemo .dgrid button{display:flex;align-items:center;gap:12px;text-align:left;border-radius:16px;border:2px solid #d9c9b8;background:#fff;color:#17323f;padding:9px 12px;min-height:74px}.dgrid img{width:54px;height:54px;object-fit:contain;flex:none;border-radius:10px}.dgrid b{display:block;font-size:17px}.dgrid small{font-weight:400;font-size:14px;color:#4b5a62}#obdemo .dall{width:100%;margin-top:12px}
.ddone{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;background:#fdeec2;border-radius:14px;padding:10px 14px;margin-top:10px;font-size:16px}
.way.demoway{grid-column:1/-1;flex-direction:row;align-items:center;gap:12px;min-height:72px}.way.demoway img{width:48px;height:48px}.way.demoway .arctext{display:flex;flex-direction:column;gap:2px}.way.demoway .arctext,.way.demoway b{color:#17323f;opacity:1}.way.demoway .arctext span{color:#4b5a62}
@media(min-width:860px) and (min-height:520px){.dstage{grid-template-columns:auto minmax(0,440px);grid-template-rows:1fr auto auto 1fr;column-gap:56px;justify-content:center;justify-items:start}.dphone{grid-row:1/5;grid-column:1}.dhead{grid-row:2;grid-column:2;text-align:left}.dhead h2{font-size:44px}.dhead p{font-size:20px}.dcap{grid-row:3;grid-column:2;text-align:left;font-size:22px;padding:14px 20px;margin-top:10px;min-height:104px}.dcap em{font-size:16px}}
@media(max-height:520px){.dhead p{display:none}.dstage{grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto 1fr;column-gap:20px;justify-items:start}.dphone{grid-row:1/3;grid-column:1}.dhead{text-align:left}.dcap{align-self:center}}
@media(prefers-reduced-motion:reduce){#obdemo *{animation:none!important;transition:none!important}.dring.on{box-shadow:0 0 0 2000px #0b203699}}`;
  document.head.appendChild(css);
  const tile = () => `<button type="button" class="way demoway" data-act="demos"><img src="${ART}otter-lantern.webp" alt=""><span class="arctext"><b>Feature demos</b><span>Quick looks at what the app can do</span></span></button>`;
  W.OB_DEMOS = { tour, pick: () => ready.then(() => pick()), tile, get state() { return { run, paused }; } };
  if (typeof render === "function") render();
  if (LIVE && !PREVIEW && !seen() && !W.VET_MODE) setTimeout(tour, 600);
})();

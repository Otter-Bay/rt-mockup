/* Keep your place, and make Back work (Ken, Dec 24, 2026: "make it so" to the gaps found by the app checks).
   1. PLACE: the set you're in (questions, answers, ruled-out choices, exam clock) is saved on this device as you go. Reload, or
      close the app and come back, and "Keep going" on Home returns to the same question. The exam clock (js/app.js) stops while the app is
      closed. In the real app this maps to users/{uid}/currentSet in Firestore.
   2. BACK: the browser or phone Back button closes the open window, or goes back one screen. On the first screen it leaves the app.
   Load last, after every file that wraps render(). Not used on the vetting pages. */
(function () {
  const W = window; if (W.VET_MODE || typeof S === "undefined") return;

  /* ---------- 1. your place in a set ---------- */
  const KEY = NS + "place", DEMO = !!W.DEMO_ON;
  const FIELDS = ["out", "sel", "done", "unsure", "unsureNew", "note", "rate", "flip", "opts", "counted", "rec"];
  const touched = (r) => r.sel || r.done || r.unsure || r.rate || r.flip || Object.values(r.out || {}).some(Boolean);
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
  const drop = () => { try { localStorage.removeItem(KEY); } catch (e) {} };
  let ready = false;
  const finished = () => S.results || S.run.every((r) => r.done || r.rate);
  function keepPlace() {
    if (!ready || !S.begun || S.mini || !S.set.length) return;   // a one-topic flashcard peek from the Study List never replaces your set
    if (finished()) return drop();
    const run = {}; S.run.forEach((r, i) => { if (touched(r)) { run[i] = {}; FIELDS.forEach((f) => { if (r[f] != null) run[i][f] = r[f]; }); } });
    try { localStorage.setItem(KEY, JSON.stringify({ demo: DEMO, mode: S.mode, qi: S.qi, end: !!S.exEnd, limit: S.limit || 0, warned: !!S.exWarned, ms: S.mode === "exam" ? examMs() : 0, set: S.set.map((ix) => [QS[ix].id, QS[ix].ans]), run })); } catch (e) {}
  }
  function restorePlace() {
    const p = read(); if (!p || !Array.isArray(p.set) || p.demo !== DEMO || !["study", "exam", "flash"].includes(p.mode)) return false;
    const at = new Map(); QS.forEach((q, i) => { if (!q.demo) at.set(q.id, i); });
    const set = [], run = []; let qi = 0;
    p.set.forEach(([id, ans], i) => { if (!at.has(id)) return;   // a question taken out since then is skipped
      if (i <= p.qi) qi = set.length;
      const q = QS[at.get(id)], r = freshRun([0])[0]; if (p.run && p.run[i] && q.ans === ans) Object.assign(r, p.run[i], { out: p.run[i].out || {} });
      set.push(at.get(id)); run.push(r); });
    if (!set.length) return false;
    S.set = set; S.mode = p.mode; newRun(); S.run = run; S.qi = qi; S.exEnd = !!p.end; S.limit = Number(p.limit) || 0; S.exWarned = !!p.warned;
    if (p.mode === "exam") run.forEach((r) => { if (r.done) { r.done = false; r.rec = true; } });   // from before answers could be changed: already in the stats
    S.started = Date.now() - (Number(p.ms) || 0);
    return true;
  }
  W.OB_PLACE = { drop: () => { drop(); S.begun = false; }, mid: () => !!(S.begun && !S.mini && !S.results && S.run.some((r) => touched(r)) && !finished()) };
  // leaving a one-topic flashcard peek puts your own set back
  function endPeek() {
    if (!S.mini || !["home", "bin", "products", "guides"].includes(S.page)) return;
    if (!restorePlace()) { S.set = ALL.slice(); S.mode = "study"; newRun(); S.begun = false; }
  }
  addEventListener("pagehide", keepPlace);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") keepPlace(); });

  /* ---------- 2. Back ---------- */
  const SKEY = NS + "trail";
  let trail = [], idx = 0, expect = null, live = false;
  const wins = () => [...document.querySelectorAll('[role="dialog"][aria-modal="true"]')].filter((e) => e.getClientRects().length);
  const view = () => S.page + (S.page === "quiz" && S.reviewing ? ":review" : "")
    + (S.page === "bin" && W.OB_BIN ? ":" + W.OB_BIN.state().VIEW : "") + (S.page === "ask" && document.querySelector('[data-act="stback"]') ? ":study" : "");
  const here = () => ({ v: view(), n: wins().length });
  const same = (a, b) => !!a && !!b && a.v === b.v && a.n === b.n;
  const keepTrail = () => { try { sessionStorage.setItem(SKEY, JSON.stringify(trail)); } catch (e) {} };
  const st = (d) => ({ obBack: d, app: NS });
  // Mark this page's own spot in the browser's history at once: set any later, a quick reload would lose it.
  const fresh = !(history.state && history.state.app === NS && history.state.obBack != null); if (fresh) history.replaceState(st(0), "");
  const push = (k) => { trail = trail.slice(0, idx + 1).concat(k); idx += 1; history.pushState(st(idx), ""); };
  const swap = (k) => { trail[idx] = k; };
  const jump = (to) => { expect = to; history.go(to - idx); };
  // Match the browser's history to the screen now showing.
  function sync() {
    if (!live || expect != null) return;
    const k = here(), top = trail[idx];
    if (same(k, top)) return;
    let i = idx - 1; while (i >= 0 && !same(trail[i], k)) i -= 1;
    if (i >= 0) return jump(i);                                    // went back by a button in the app: unwind to that screen
    if (top.v === k.v && k.n < top.n) swap(k);
    else if (top.n > 0 && top.v !== k.v) swap(k);                  // a window that led to a new screen gives its spot to that screen
    else { if (k.n > 0 && top.v !== k.v) push({ v: k.v, n: 0 }); push(k); }
    keepTrail();
  }
  function closeWin() {
    const n = wins().length, open = typeof CALC !== "undefined" && CALC.open;
    if (open) CALC.open = false;                                   // Escape belongs to the calculator while it's open
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    if (wins().length >= n) { const w = wins().pop(), x = w && w.querySelector('[aria-label^="Close"],[data-act$="close"]'); if (x) x.click(); }
    if (open && S.page === "quiz") { CALC.open = true; render(); }
  }
  const LEAVE = { guide: "sgback", ask: "askback", head3d: "closehead3d" };
  function show(t) {
    for (let i = 0; i < 4 && wins().length > (view() === t.v ? t.n : 0); i += 1) { const n = wins().length; closeWin(); if (wins().length >= n) break; }
    const now = view(), A = W.PAGE_ACTIONS, page = t.v.split(":")[0];
    if (now === t.v) return;
    if (now === "ask:study") { A.stback(); render(); }
    else if (now === "quiz:review") { (A.backresults || (() => { S.reviewing = false; S.fb = null; }))(); }
    else if (now.startsWith("bin:") && now !== "bin:bin") A.binback();
    else if (LEAVE[S.page]) A[LEAVE[S.page]]();
    if (S.page !== page && (page === "quiz" || page === "stats" || (W.PAGES || {})[page])) S.page = page;
    S.view = null; S.toTop = true;
    render();
  }
  let early = null;   // a Back press that came while the page was still starting up
  addEventListener("popstate", (e) => onBack(e.state));
  function onBack(state) {
    const d = state && state.app === NS ? state.obBack : null; if (d == null) return;
    if (!live) { early = state; return; }
    if (expect != null) { idx = expect; expect = null; trail.length = Math.min(trail.length, idx + 1); keepTrail(); sync(); return; }
    const back = d < idx; idx = d; const t = trail[idx] || { v: "home", n: 0 };
    show(t); const k = here(); trail[idx] = k; keepTrail();
    if (back && idx > 0 && same(k, trail[idx - 1])) jump(idx - 1);   // never a Back press that does nothing
  }
  // Reloaded before the page finished starting: still note the screen, so the reload comes back to it.
  addEventListener("pagehide", () => {
    if (live) return;
    const h = history.state, d = h && h.app === NS && h.obBack != null ? h.obBack : 0; let t = [];
    if (d) { try { t = JSON.parse(sessionStorage.getItem(SKEY)) || []; } catch (e) {} if (t.length < d) return; }
    trail = t.slice(0, d).concat({ v: view(), n: 0 }); keepTrail();
  });
  const later = () => { setTimeout(sync, 0); setTimeout(sync, 120); };   // some windows open just after the tap
  ["click", "keydown"].forEach((t) => document.addEventListener(t, later, true));

  /* ---------- start ---------- */
  const r0 = render;
  render = function () { endPeek(); const out = r0.apply(this, arguments); keepPlace(); return out; };
  const start = () => {
    const s = history.state, mine = !fresh && s && s.app === NS && s.obBack != null;
    let old = null; if (mine) { try { old = JSON.parse(sessionStorage.getItem(SKEY)); } catch (e) {} }
    const was = old && old[s.obBack], got = restorePlace(); ready = true;
    // a reload returns to the screen you were on
    if (was && S.page === "home") { const v = was.v; if ((v === "quiz" && got) || v === "stats" || v === "products") S.page = v; if (v === "quiz" && S.mode === "exam") S.paused = true; }
    setTimeout(() => { trail = old && old.length > s.obBack ? old.slice(0, s.obBack + 1) : [here()]; idx = trail.length - 1;
      if (!(old && old.length > s.obBack)) history.replaceState(st(0), ""); trail[idx] = here(); live = true; keepTrail(); if (early) { const x = early; early = null; onBack(x); } }, 250);
  };
  // On a slow phone the questions can arrive before this file does; then the usual after-load moment has already passed.
  if (QS.length) { start(); render(); } else (W.AFTER_LOAD = W.AFTER_LOAD || []).push(start);
})();

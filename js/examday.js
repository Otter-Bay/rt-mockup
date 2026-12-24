/* Exam mode moves the way each real exam does (Ken, Dec 24, 2026). Facts and sources: hub how-to/real-exam-blanks-and-breaks.md.
   Every app: a tapped answer is saved at once and can be changed until the exam is finished; blanks can be skipped and come back to;
   nothing is scored or added to the student's stats until they finish.
   NBRC (CRT/RRT, SDS): bookmark, and a >> button that cycles through blank or bookmarked questions. (Candidate Handbook, Sept 2026, p. 14)
   RPSGT: mark questions for review (BRPT handbook), then a review screen after the last question: review all, incomplete or flagged.
          The review screen follows Pearson VUE's general exam tutorial; BRPT's handbook doesn't describe it.
   CNA:   Back, Next, flag, and a Summary of question numbers; Submit asks first and says if any are blank. (Credentia online exam guide)
   One place to change if an exam changes its rules. Load before app.js. */
(function () {
  const W = window;
  const NBRC = { flag: "Bookmark", flagged: "Bookmarked", title: "Go to a question", end: "Finish", finish: "Finish exam", ask: "Finish your exam?", jump: true,
    how: "On the NBRC exam you can leave a question blank, bookmark it, and change any answer until you finish or time runs out. The >> button takes you to the next blank or bookmarked question. There's no penalty for guessing." };
  const RULES = { RRT: NBRC, SDS: NBRC,
    RPSGT: { flag: "Flag", flagged: "Flagged", title: "Review screen", end: "Review", finish: "End review", ask: "End your review?", review: true,
      how: "On the RPSGT exam you can mark questions to review later in your session. There's no penalty for guessing, so choose an answer for every question. The review screen here works like the one in Pearson VUE's exam tutorial." },
    CNA: { flag: "Flag", flagged: "Flagged", title: "Summary", end: "Submit", finish: "Submit test", ask: "Submit your test?", grid: true,
      how: "On Credentia's online CNA test you can go back, flag a question, and open a Summary to jump to any number. Before you submit, it tells you if any questions are blank. Some test sites use paper or a different company, so ask which one you'll have." } };
  const rules = () => RULES[W.EXAM || "RRT"] || NBRC;
  const on = () => !W.VET_MODE && S.mode === "exam" && !S.results;
  const blank = (i) => !S.run[i].sel, flag = (i) => !!S.run[i].unsure;
  const n = (f) => S.run.filter((r, i) => f(i)).length;
  const last = () => S.qi === S.set.length - 1;
  const move = (i) => { S.qi = i; S.scale = null; S.fb = null; S.exMsg = ""; S.toTop = true; if (last()) S.exEnd = true; };
  const list = () => { S.exWalk = ""; if (rules().review && last()) S.exEnd = true; if (W.OB_QPICK) { OB_QPICK.state.open = true; OB_QPICK.state.f = "all"; OB_QPICK.state.msg = ""; } };
  function next() {
    S.exMsg = "";
    if (S.exWalk) {   // RPSGT: going through only the incomplete or flagged ones
      const t = S.exWalk === "todo" ? blank : flag; for (let i = S.qi + 1; i < S.set.length; i += 1) if (t(i)) return move(i);
      return list();
    }
    if (!last()) return move(S.qi + 1);
    S.exEnd = true; if (rules().review) list(); else S.askFinish = true;
  }
  function jump() {   // NBRC's >> button: the next blank or bookmarked question, around and around
    for (let k = 1; k < S.set.length; k += 1) { const i = (S.qi + k) % S.set.length; if (blank(i) || flag(i)) return move(i); }
    S.exMsg = blank(S.qi) || flag(S.qi) ? "This is the only one left." : "No blank or bookmarked questions left.";
  }
  // RPSGT: "End review" only makes sense once the review screen has come up
  const early = () => rules().review && !S.exEnd, fin = () => early() ? "Finish exam" : rules().finish;
  const nextLabel = () => last() && !S.exWalk ? rules().end : S.run[S.qi].sel ? "Next" : "Skip";
  const btn = (act, text, off) => `<button type="button" class="btn grey" data-act="${act}" ${off ? "disabled" : ""}>${text}</button>`;
  function row(pauseIcon) {
    const R = rules();
    return `${S.exWalk ? `<p class="exwalk">Reviewing ${S.exWalk === "todo" ? "incomplete" : "flagged"} questions only.</p>` : ""}${S.exMsg ? `<p class="exwalk" role="status">${S.exMsg}</p>` : ""}
      <div class="examrow">${btn("exback", "Back", S.qi === 0)}${R.jump ? btn("exjump", "Next blank &raquo;") : R.grid ? btn("exlist", "Summary") : S.exEnd ? btn("exlist", "Review screen") : ""}${btn("expause", `${pauseIcon}<span>Pause</span>`)}<button type="button" class="btn grey finishbtn" data-act="finishask">${fin()}</button></div>`;
  }
  function dialog() {
    const R = rules(), b = n(blank), f = n(flag);
    return `<div class="scrim"><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="finT"><h2 id="finT">${early() ? "Finish your exam?" : R.ask}</h2>
      <p style="margin:0">${b ? `<b>${b} question${b === 1 ? " is" : "s are"} blank.</b> Blank questions count as wrong, so a guess can only help.` : "Every question has an answer."}${f ? ` You still have ${f} ${R.flagged.toLowerCase()} question${f === 1 ? "" : "s"}.` : ""}</p>
      ${b ? `<button type="button" class="btn grey" data-act="exfirst">Go to a blank question</button>` : ""}
      <div class="row"><button type="button" class="btn grey" data-act="finishno">Keep going</button><button type="button" class="btn" data-act="finishyes">${fin()}</button></div></div></div>`;
  }
  // the question list (js/qpick.js) in exam wording; CNA gets a grid of numbers, like Credentia's Summary
  function chips(total) { const R = rules();
    return R.review ? [["all", `Review all ${total}`], ["todo", `Review incomplete ${n(blank)}`], ["flag", `Review flagged ${n(flag)}`]]
      : [["all", `All ${total}`], ["todo", `Blank ${n(blank)}`], ["flag", `${R.flagged} ${n(flag)}`]]; }
  function grid(show) {
    return `<p class="exkey"><span class="exdot done">1</span>Answered <span class="exdot">2</span>Blank <span class="exdot flag">3</span>Flagged</p>
      <div class="exgrid">${show.map((i) => `<button type="button" class="exdot${blank(i) ? "" : " done"}${flag(i) ? " flag" : ""}${i === S.qi ? " here" : ""}" data-act="qpickto" data-i="${i}" ${i === S.qi ? 'aria-current="true"' : ""} aria-label="Question ${i + 1}, ${blank(i) ? "blank" : "answered"}${flag(i) ? ", flagged" : ""}">${i + 1}</button>`).join("") || `<p class="qpnone">None.</p>`}</div>`;
  }
  /* The countdown (Ken, Dec 24): the real exam's time per question (js/exam_outline.js: 4 hours for 185 on the RT exam, and so on),
     rounded up to a whole minute. At zero the exam ends and is scored; blanks are wrong. One warning: 15 minutes left on long sets, as
     the CNA test gives, and 5 minutes or 1 minute on shorter ones. S.limit 0 = no countdown (an exam started before this existed). */
  const MIN = 60000;
  const limitFor = (n) => { const O = W.EXAM_OUTLINE; return O && n ? Math.ceil(n * parseInt(O.time, 10) * 60 / O.items) * MIN : 0; };
  const left = () => Math.max(0, (S.limit || 0) - examMs());
  const hms = (ms) => { const s = Math.ceil(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, "0"); return h ? `${h}:${String(m).padStart(2, "0")}:${x}` : `${m}:${x}`; };
  const words = (ms) => { const t = Math.round(ms / MIN), h = Math.floor(t / 60), m = t % 60, p = (k, w) => `${k} ${w}${k === 1 ? "" : "s"}`; return [h && p(h, "hour"), (m || !h) && p(m, "minute")].filter(Boolean).join(" "); };
  const clock = () => S.limit ? hms(left()) : hms(Math.floor(examMs() / 1000) * 1000);
  const warnAt = () => S.limit >= 60 * MIN ? 15 * MIN : S.limit >= 15 * MIN ? 5 * MIN : S.limit >= 3 * MIN ? MIN : 0;
  const low = () => !!S.limit && left() <= warnAt();
  let tickAt = 0, noteEnd = 0;
  function note() {   // drawn straight onto the page, so it never disturbs what the student is doing
    const old = document.getElementById("exnote"), show = Date.now() < noteEnd && on() && S.page === "quiz" && !S.paused;
    if (!show) { if (old) old.remove(); return; }
    if (old) return;
    const ph = document.getElementById("phone"), d = document.createElement("p"); d.id = "exnote"; d.setAttribute("role", "status"); ph.append(d); d.textContent = `${words(warnAt())} left`;
  }
  // Runs once a second. Returns true when the time is up.
  function tick() {
    const now = Date.now(), gap = tickAt ? now - tickAt : 0; tickAt = now;
    if (!on() || S.page !== "quiz" || S.pausedAt) { note(); return false; }
    if (gap > 15000) { S.away = (S.away || 0) + gap; pauseExam(); render(); return false; }   // the device was asleep: give the time back and wait on the paused screen
    const t = document.getElementById("timer"); if (t) t.textContent = clock();
    const b = document.querySelector(".exclock"); if (b) b.classList.toggle("low", low());
    if (!S.limit) return false;
    if (low() && !S.exWarned) { S.exWarned = true; noteEnd = now + 10000; }
    note();
    return left() <= 0;
  }
  W.OB_EXAMDAY = { limitFor, left, clock, words, low, tick,  rules, on, blank, flag, last, next, nextLabel, fin, row, dialog, chips, grid, move, reset: () => { S.exWalk = ""; S.exEnd = false; S.exMsg = ""; S.exWarned = false; S.timeUp = false; S.limit = !W.VET_MODE && S.mode === "exam" ? limitFor(S.set.length) : 0; } };
  Object.assign(W.PAGE_ACTIONS = W.PAGE_ACTIONS || {}, {
    exback: () => { if (S.qi > 0) { S.exWalk = ""; move(S.qi - 1); } },
    exjump: jump,
    exlist: list,
    exfirst: () => { S.askFinish = false; S.exWalk = ""; const i = S.run.findIndex((r) => !r.sel); if (i >= 0) move(i); },
  });
})();

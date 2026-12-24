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
  W.OB_EXAMDAY = { rules, on, blank, flag, last, next, nextLabel, fin, row, dialog, chips, grid, move, reset: () => { S.exWalk = ""; S.exEnd = false; S.exMsg = ""; } };
  Object.assign(W.PAGE_ACTIONS = W.PAGE_ACTIONS || {}, {
    exback: () => { if (S.qi > 0) { S.exWalk = ""; move(S.qi - 1); } },
    exjump: jump,
    exlist: list,
    exfirst: () => { S.askFinish = false; S.exWalk = ""; const i = S.run.findIndex((r) => !r.sel); if (i >= 0) move(i); },
  });
})();

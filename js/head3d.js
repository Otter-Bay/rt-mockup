/* Head measuring in 3D (Jac's idea, Dec 21; her measure-it-yourself version, Dec 22): a 3D head measured the 10-20 way. SDS and RPSGT only (they alone load this file).
   The lesson itself is its own small page, head3d/index.html, shown inside the app screen. This file adds:
     - the "head3d" page (opened with openhead3d, closed with closehead3d, back to where the learner was),
     - way(): the Home tile, and btn(k): the "See it in 3D" button on the electrode card (info sheet, Ask, Study List, study sheet).
   No outside service: the 3D library (three.js, MIT) and the head (MakeHuman, CC0) are files in head3d/. */
(function () {
  const W = window, KEY = "electrodes", SRC = (document.currentScript || {}).src || "";
  const ROOT = SRC.replace(/js\/head3d\.js.*$/, ""), V = (SRC.match(/v=([^&]+)/) || [])[1] || "";
  let back = null;
  const CUBE = '<svg class="binsi" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/></svg>';
  const has = (k) => k === KEY;
  const btn = (k, cls) => has(k) ? `<button type="button" class="${cls || "h3btn"}" data-act="openhead3d">${CUBE}<span>${cls ? "3D head" : "See it in 3D: measure the head"}</span></button>` : "";
  const way = () => `<button type="button" class="way h3way" data-act="openhead3d"><img src="${ROOT}head3d/thumb.jpg" alt="" width="96" height="84"><span class="arctext"><b>Measure the head in 3D</b><span>Pull the tape, mark it, place the leads</span></span></button>`;
  const page = () => `<div class="h3page"><header class="h3top"><button type="button" data-act="closehead3d">‹ Back</button><h1>Measure the head in 3D</h1><span class="draft">Draft</span></header>
    <iframe title="Head measuring in 3D" src="${ROOT}head3d/index.html?app=${W.EXAM}&amp;v=${V}"></iframe></div>`;
  const pos = () => ["content", ".obscroll", ".asksheet", ".askbody"].map((s) => [s, (s[0] === "." ? document.querySelector(s) : document.getElementById(s))]).filter((x) => x[1]).map(([s, e]) => [s, e.scrollTop]);
  W.OB_HEAD3D = { has, btn, way };
  W.PAGES = Object.assign(W.PAGES || {}, { head3d: page });
  W.PAGE_ACTIONS = Object.assign(W.PAGE_ACTIONS || {}, {
    openhead3d: () => { back = { page: S.page, scale: S.scale, pos: pos() }; S.scale = null; S.page = "head3d"; },
    closehead3d: () => { const b = back || { page: "home", scale: null, pos: [] }; back = null; S.page = b.page; S.scale = b.scale;
      setTimeout(() => b.pos.forEach(([s, y]) => { const e = s[0] === "." ? document.querySelector(s) : document.getElementById(s); if (e) e.scrollTop = y; }), 0); },
  });
})();

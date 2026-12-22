/* Painted worlds for the games (Ken, Dec 21): every topic's games play on one watercolor map with numbered lights, and a perfect
   round lights the star and earns that world's otter badge. Same look as the study guides (The Shallows, The Narrows, The Night Tide,
   First Light, Blood Gas Bay). To give a new topic a world, add its card key to TOPIC; to add a world, add its map, badge and lights.
   Map pixels are 1736 x 968. Badges earned are saved per device under obWorlds. Load before bin.js. */
(function () {
  const W = window;
  const WORLDS = {
    firstlight: { name: "First Light", glass: "#F7E9E6", bay: "#094A61", top: 215, star: [1477, 409, 20], lights: [[237, 581, 28], [463, 506, 25], [678, 593, 27], [723, 435, 22], [888, 381, 19], [1048, 339, 17], [1175, 309, 15], [1158, 468, 24]] },
    narrows: { name: "The Narrows", glass: "#F6EFE0", bay: "#0B4652", top: 95, star: [1426, 145, 13], lights: [[436, 750, 26], [566, 672, 22], [669, 610, 20], [755, 555, 19], [832, 509, 16], [901, 470, 14], [963, 437, 13], [1020, 405, 12], [1072, 381, 12], [1122, 359, 11], [1166, 338, 11], [1205, 319, 11]] },
    bloodgas: { name: "Blood Gas Bay", glass: "#E4F1F0", bay: "#094A61", top: 18, star: [1531, 62, 16], lights: [[258, 668, 30], [410, 518, 30], [602, 432, 30], [774, 300, 28], [968, 410, 28], [1184, 494, 28], [1368, 372, 28]] },
    shallows: { name: "The Shallows", glass: "#E5EEF5", bay: "#12305C", top: 40, star: [1135, 295, 16], lights: [[461, 564, 27], [565, 499, 25], [675, 459, 24], [782, 432, 22], [882, 412, 21], [963, 390, 20], [1029, 359, 18], [1083, 333, 17]] },
    nighttide: { name: "The Night Tide", glass: "#ECE9F8", bay: "#2E2670", top: 30, star: [1458, 109, 14], lights: [[268, 662, 28], [451, 629, 27], [620, 597, 25], [770, 570, 23], [911, 546, 22], [1041, 523, 21], [1160, 503, 19], [1266, 476, 18]] },
    lamplight: { name: "Lamplight Path", glass: "#EFF4E8", bay: "#2F5233", top: 70, star: [1133, 283, 14], lights: [[238, 462, 30], [566, 417, 23], [714, 395, 19], [849, 379, 17], [909, 365, 15], [1128, 364, 15], [1196, 392, 19]] },
  };
  const TOPIC = { apgar: "firstlight", nrp: "firstlight", gaslaws: "narrows", abg: "bloodgas", oxy: "bloodgas", ahi: "shallows", hypopnea: "shallows", staging: "nighttide" };
  const FALL = { RRT: "bloodgas", SDS: "nighttide", RPSGT: "shallows", CNA: "lamplight" };
  const id = (k) => TOPIC[k] || FALL[W.EXAM || "RRT"] || "bloodgas";
  const of = (k) => WORLDS[id(k)];
  if (typeof document === "undefined") { W.OB_WORLDS = { WORLDS, TOPIC, id, of }; return; }

  const ROOT = ((document.querySelector('link[href*="home.css"]') || {}).href || "").replace(/css\/home\.css.*$/, "") + "images/worlds/";
  const got = () => { try { return JSON.parse(localStorage.getItem("obWorlds") || "{}") || {}; } catch (e) { return {}; } };
  const earn = (k) => { const o = got(); o[id(k)] = 1; try { localStorage.setItem("obWorlds", JSON.stringify(o)); } catch (e) {} };
  // how far along a round is, from 0 to 1: boss health, escape locks, or right answers out of the round
  const frac = (g) => Math.max(0, Math.min(1, g.game === "boss" ? (100 - g.hp) / 100 : g.game === "escape" ? g.open / g.n : g.right / (g.n || 1)));
  const vars = (k) => { const w = of(k); return `;--glass:${w.glass};--bay:${w.bay};--wmap:url(${ROOT}${id(k)}-map.webp)`; };
  function banner(k, g) {
    const w = of(k), n = w.lights.length, done = !!(g && g.over && g.win), all = done && g.wrong === 0 && g.right > 0;
    const lit = g ? (done ? n : Math.floor(frac(g) * n + 1e-6)) : 0, was = g && g.litWas != null ? g.litWas : lit;
    if (g) g.litWas = lit;
    const dot = (l, i, on, t, fresh) => `<b class="${on ? "on" : ""}${fresh ? " new" : ""}" style="left:${l[0] / 17.36}%;top:${l[1] / 9.68}%;width:max(17px,${l[2] * 1.75 / 17.36}%);font-size:max(12px,${l[2] * 1.05 / 17.36}cqw)">${t}</b>`;
    return `<div class="wbanner" role="img" aria-label="${w.name}: ${lit} of ${n} lights on${all ? ", and the star" : ""}"><div style="margin-top:-${w.top / 17.36}%">${w.lights.map((l, i) => dot(l, i, i < lit, i + 1, i < lit && i >= was)).join("")}${dot(w.star, n, all, "★", all)}</div><span>${w.name}</span></div>`;
  }
  const badge = (k, cls) => `<img class="wbadge ${cls || ""}" src="${ROOT}${id(k)}-badge.webp" alt="${of(k).name} badge" width="180" height="188">`;
  const PIC = ["coach.webp", "coach-2.webp", "coach-3.webp"]; let turn = 0;
  // the answer banner: an otter and a check for a right answer, a clear mark and the right answer for a miss
  const verdict = (ok, a, whyHtml, n) => `<div class="wv ${ok ? "yes" : "no"}">${ok ? `<img src="${ROOT.replace("worlds/", "brand/")}${PIC[(n || turn++) % PIC.length]}" alt="" width="76" height="76">` : ""}<p class="gwhy"><b class="wvh">${ok ? "✓ Right!" : "✕ Not quite"}</b><span class="wva">${ok ? "" : "✓ Right answer: "}${a}</span>${whyHtml ? `<span>${whyHtml}</span>` : ""}</p></div>`;

  const css = document.createElement("style");
  css.textContent = `
.bin.gworld { background: var(--glass); }
.wbanner { position: relative; overflow: hidden; flex: none; aspect-ratio: 1736 / 720; border-radius: 16px; background: var(--bay); }
.wbanner > div { position: relative; aspect-ratio: 1736 / 968; background: var(--wmap) center / 100% 100%; container-type: inline-size; }
.wbanner b { position: absolute; aspect-ratio: 1; border-radius: 50%; transform: translate(-50%, -50%); display: grid; place-items: center; font: 900 12px/1 var(--font); color: #fff; background: #0b2036c9; }
.wbanner b.on { background: #ffd873; color: #3a2100; z-index: 2; box-shadow: 0 0 14px 6px #ffb84a; }
.wbanner b.new { animation: wlit .7s cubic-bezier(.3, 1.6, .5, 1); }
@keyframes wlit { from { transform: translate(-50%, -50%) scale(.3); } 60% { transform: translate(-50%, -50%) scale(1.5); } }
.wbanner > span { position: absolute; right: 10px; bottom: 9px; z-index: 3; padding: 3px 11px; border-radius: 9px; background: #0b2036d9; color: #fff; font: 700 15px/1.3 "Fredoka", var(--font); }
.wbadge { display: block; width: 180px; height: auto; margin: 0 auto; animation: gpop .7s; } .wbadge.dim { filter: grayscale(1); opacity: .5; animation: none; }
.whead { display: grid; grid-template-columns: 84px 1fr; gap: 12px; align-items: center; } .whead .wbadge { width: 84px; } .whead p { margin: 0; }
.wv { display: flex; gap: 14px; align-items: center; border-radius: 16px; padding: 12px 16px; background: #f8d9cf; border-left: 8px solid #a63c22; } .wv.yes { background: #bfe8df; border-color: #dca83e; }
.wv img { width: 76px; height: 76px; border-radius: 50%; flex: none; object-fit: cover; box-shadow: 0 0 0 3px #dca83e; animation: gpop .45s; }
.wv .gwhy { background: none; padding: 0; color: #6d2312; } .wv.yes .gwhy { color: #083c38; } .wv .gwhy span { display: block; } .wv .wvh { display: block; font: 700 24px/1.15 "Fredoka", var(--font); } .wv .wva { font-weight: 700; font-size: 17px; } .wv.no .gwhy .wva { display: inline-block; background: #bfe8df; color: #083c38; border-radius: 9px; padding: 3px 11px; margin: 3px 0; } .gworld .gopt.right::before { content: "✓ "; } .gworld .gopt.wrong::before { content: "✕ "; }
.gworld .gfield { background: linear-gradient(#0b2036b0, #0b203699), var(--wmap) 50% 60% / cover; } .gworld .gfield::before { display: none; }
.gworld .gfall { background: linear-gradient(#ffffff55, #ffffff55), var(--wmap) 50% 60% / cover; }
.gworld .gboss, .gworld .gdoor { background: linear-gradient(#0b2036c4, #0b2036c4), var(--wmap) 50% 60% / cover; color: #fff; }
@media (prefers-reduced-motion: reduce) { .wbanner b.new, .wv img, .wbadge { animation: none; } }`;
  document.head.appendChild(css);
  W.OB_WORLDS = { WORLDS, TOPIC, id, of, vars, banner, badge, earn, got, verdict };
})();

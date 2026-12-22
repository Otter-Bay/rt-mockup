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
    windward: { name: "Windward", glass: "#EDF4E4", bay: "#22401F", top: 0, star: [1322, 66, 18], lights: [[596, 700, 26], [776, 585, 24], [900, 505, 22], [1002, 428, 20], [1084, 378, 19], [1158, 325, 17], [1214, 275, 15]] },
    twilight: { name: "Twilight Lock", glass: "#E6EAFA", bay: "#1A2152", top: 40, star: [1490, 182, 18], lights: [[156, 398, 28], [455, 325, 24], [662, 276, 20], [840, 256, 16], [976, 246, 16], [1090, 248, 14], [1272, 250, 13], [1342, 246, 17], [1392, 238, 15]] },
    springfalls: { name: "Spring Falls", glass: "#E3F2EA", bay: "#0F5A5C", top: 190, star: [1452, 256, 20], lights: [[402, 722, 22], [526, 606, 22], [644, 490, 22], [762, 418, 21], [896, 390, 21], [930, 572, 24], [1056, 522, 24], [1178, 450, 23], [1306, 420, 22], [1418, 366, 20]] },
    crimsonfleet: { name: "Crimson Fleet", glass: "#FBEAE8", bay: "#4A0F20", top: 0, star: [1276, 46, 18], lights: [[224, 586, 30], [426, 556, 27], [598, 532, 26], [754, 510, 24], [896, 492, 22], [1024, 474, 20], [1136, 458, 19], [1240, 442, 17]] },
    signalpoint: { name: "Signal Point", glass: "#ECEFF4", bay: "#22324A", top: 30, star: [1368, 122, 16], lights: [[386, 392, 27], [580, 352, 24], [736, 322, 21], [864, 304, 18], [968, 290, 16], [1058, 276, 14], [1136, 266, 13], [1202, 260, 12], [1262, 254, 11]] },
    goldencrossing: { name: "Golden Crossing", glass: "#FBF1E0", bay: "#4A2C10", top: 40, star: [1311, 92, 16], lights: [[322, 534, 26], [515, 458, 23], [664, 407, 20], [802, 354, 18], [917, 312, 17], [1021, 281, 15], [1129, 249, 14], [1210, 228, 13]] },
    lifeline: { name: "Lifeline Beach", glass: "#FDEBE2", bay: "#7A2A20", top: 70, star: [1504, 137, 20], lights: [[321, 571, 40], [639, 477, 34], [866, 410, 28], [1026, 357, 24], [1156, 318, 21], [1224, 282, 19], [1279, 249, 17], [1330, 216, 15], [1376, 192, 14]] },
    lamplight: { name: "Lamplight Path", glass: "#EFF4E8", bay: "#2F5233", top: 70, star: [1133, 283, 14], lights: [[238, 462, 30], [566, 417, 23], [714, 395, 19], [849, 379, 17], [909, 365, 15], [1128, 364, 15], [1196, 392, 19]] },
  };
  const TOPIC = {};
  Object.entries({
    firstlight: "apgar nrp ls", bloodgas: "abg abbr_gas", crimsonfleet: "cao2 dyshb", goldencrossing: "aa oxy", lifeline: "cpr acls start", springfalls: "o2dev cylinder hfnc", windward: "ventmodes ventcalc weaning ardsnet berlin abbr_vent abbr_mode",
    narrows: "gold naepp actionplan croup cf pft gaslaws borg abbr_pft abbr_rx", signalpoint: "gcs rass ecg mallampati airwaysize airwaycare spaulding precautions abbr_dx abbr_equip abbr_care abbr_donotuse",
    shallows: "ahi hypopnea resp_adult peds_resp hsat stopbang", nighttide: "staging arousal plm cardiac stats latency tech ess circadian mslt electrodes infant artifacts",
  }).forEach(([w, ks]) => ks.split(" ").forEach((k) => { TOPIC[k] = w; }));
  // CPAP and bilevel topics share the canal in every app
  "niv papmodes titration o2titr cms download alt_tx".split(" ").forEach((k) => { TOPIC[k] = "twilight"; });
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
    if (g && g.L) return guideBanner(k, g);
    const w = of(k), n = w.lights.length, done = !!(g && g.over && g.win), all = done && g.wrong === 0 && g.right > 0;
    const lit = g ? (done ? n : Math.floor(frac(g) * n + 1e-6)) : 0, was = g && g.litWas != null ? g.litWas : lit;
    if (g) g.litWas = lit;
    const dot = (l, i, on, t, fresh) => `<b class="${on ? "on" : ""}${fresh ? " new" : ""}" style="left:${l[0] / 17.36}%;top:${l[1] / 9.68}%;width:max(17px,${l[2] * 1.75 / 17.36}%);font-size:max(12px,${l[2] * 1.05 / 17.36}cqw)">${t}</b>`;
    return `<div class="wbanner" role="img" aria-label="${w.name}: ${lit} of ${n} lights on${all ? ", and the star" : ""}"><div style="margin-top:-${w.top / 17.36}%">${w.lights.map((l, i) => dot(l, i, i < lit, i + 1, i < lit && i >= was)).join("")}${dot(w.star, n, all, "★", all)}</div><span>${w.name}</span></div>`;
  }
  // study guides: keep only lights far enough apart to read on a phone, then use n of them, spread out from first to last
  const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const clear = (k) => { const w = of(k); return w.lights.reduce((o, l) => (o.every((x) => gap(x, l) >= 96) && gap(l, w.star) >= 84 ? [...o, l] : o), []); };
  const spread = (k, n) => { const l = clear(k); return Array.from({ length: n }, (_, i) => l[Math.round(i * (l.length - 1) / Math.max(1, n - 1))]); };
  function guideBanner(k, g) {
    const w = of(k), all = g.L.length === g.n && g.L.every(Boolean), at = (l) => `left:${l[0] / 17.36}%;top:${l[1] / 9.68}%;width:max(19px,${l[2] * 1.75 / 17.36}%);font-size:max(12px,${l[2] * 1.05 / 17.36}cqw)`;
    return `<div class="wbanner" role="img" aria-label="${w.name}: ${g.L.filter(Boolean).length} of ${g.n} lights on${all ? ", and the star" : ""}"><div style="margin-top:-${w.top / 17.36}%">${spread(k, g.n).map((l, i) => `<b class="${g.L[i] ? "on" : ""}${g.L[i] && i === g.fresh ? " new" : ""}" style="${at(l)}">${i + 1}</b>`).join("")}<b class="${all ? "on new" : ""}" style="${at(w.star)}">★</b></div><span>${w.name}</span></div>`;
  }
  const badge = (k, cls) => `<img class="wbadge ${cls || ""}" src="${ROOT}${id(k)}-badge.webp" alt="${of(k).name} badge" width="180" height="188">`;
  const PIC = ["coach.webp", "coach-2.webp", "coach-3.webp"]; let turn = 0;
  // the answer banner: an otter and a check for a right answer, a clear mark and the right answer for a miss
  const verdict = (ok, a, whyHtml, n) => `<div class="wv ${ok ? "yes" : "no"}">${ok ? `<img src="${ROOT.replace("worlds/", "brand/")}${PIC[(n || turn++) % PIC.length]}" alt="" width="76" height="76">` : ""}<p class="gwhy"><b class="wvh">${ok ? "✓ Right!" : "✕ Not quite"}</b><span class="wva">${ok ? "" : "✓ Right answer: "}${a}</span>${whyHtml ? `<span>${whyHtml}</span>` : ""}</p></div>`;

  // Calculator for study guides and games (Ken, Dec 21: every question that needs math gets one). Same look everywhere; no eval.
  const calcEv=s=>{let i=0;const P=()=>{let v=T();while(s[i]=='+'||s[i]=='−'){const o=s[i++],w=T();v=o=='+'?v+w:v-w}return v},T=()=>{let v=F();while(s[i]=='×'||s[i]=='÷'){const o=s[i++],w=F();v=o=='×'?v*w:v/w}return v},F=()=>{if(s[i]=='−'){i++;return-F()}if(s[i]=='('){i++;const v=P();if(s[i++]!=')')throw 0;return v}const m=/^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));if(!m)throw 0;i+=m[0].length;return parseFloat(m[0])};const v=P();if(i<s.length||!isFinite(v))throw 0;return v};
  const KEYS = ["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ".", "(", ")", "C", "⌫", "+", "="];
  const NAME = { "÷": "Divide", "×": "Times", "−": "Minus", "+": "Plus", "=": "Equals", C: "Clear", "⌫": "Backspace" };
  W.OB_CALC = {
    need: (q) => !!q && (!!q.c || /\d[^.]*[×÷]|\d\)?\s*[+−]\s*\(?\d/.test(q.why || "")),
    html: (st, act, open) => `<details class="gcalc"${open ? " open" : ""}><summary>${typeof CALC_ICON === "string" ? CALC_ICON : ""}Calculator</summary><div class="gcalcd" aria-live="polite">${st.calc || "0"}</div><div class="gkeys">${KEYS.map((k) => `<button type="button" data-act="${act}" data-v="${k}" class="${/[÷×−+=]/.test(k) ? "op" : ""}"${NAME[k] ? ` aria-label="${NAME[k]}"` : ""}>${k}</button>`).join("")}</div></details>`,
    key: (st, k) => { let c = st.calc || ""; if (c === "Error") c = "";
      if (k === "C") { c = ""; st.calcDone = false; } else if (k === "⌫") { c = c.slice(0, -1); st.calcDone = false; }
      else if (k === "=") { if (!c) return; try { c = String(Math.round(calcEv(c) * 1e6) / 1e6).replace("-", "−"); } catch (e) { c = "Error"; } st.calcDone = true; }
      else { if (st.calcDone && /[\d.(]/.test(k)) c = ""; st.calcDone = false; if (c.length < 40) c += k; }
      st.calc = c; document.querySelectorAll(".gcalcd").forEach((el) => { el.textContent = c || "0"; }); },
  };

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
  W.OB_WORLDS = { WORLDS, TOPIC, id, of, vars, banner, badge, earn, got, verdict, clear, ROOT };
})();

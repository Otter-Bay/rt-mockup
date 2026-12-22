/* Painted study guides inside each app (Ken, Dec 21: "Use the study guide lists in each app to make sure you upgrade to the new theme
   for every guide"). One page per info card: painted map, the card's facts as study cards, From memory, then one question per light.
   A perfect round lights the star and earns that world's badge. Facts come from the card itself (scales files); questions come from
   guide_questions.js, and glossary cards make their own from the table. Load after worlds.js and guide_questions.js, before bin.js. */
(function () {
  const W = window;
  if (typeof document === "undefined" || !W.SCALES || !W.OB_WORLDS) return;
  const EXAM = W.EXAM || "RRT", FIELD = { RRT: "rt", SDS: "sleep", RPSGT: "sleep", CNA: "cna" }[EXAM] || "rt";
  const KEY = "obGuides:" + EXAM, WO = W.OB_WORLDS;
  const plain = (h) => String(h || "").replace(/<br\s*\/?>/gi, "; ").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuf = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((v) => v[1]);
  const order = (a) => a.every((v) => /^[-−+]?[\d.,]+%?( ?[a-zA-Z%/]+)?$/.test(v)) ? [...a].sort((x, y) => parseFloat(x.replace("−", "-")) - parseFloat(y.replace("−", "-"))) : shuf(a);
  const done = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } };
  const cells = (tr) => [...tr.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/g)].map((m) => m[1]);
  const tables = (body) => [...String(body || "").matchAll(/<table[\s\S]*?<\/table>/g)].map((m) => { const r = [...m[0].matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map((x) => cells(x[1])); return { heads: r[0] || [], rows: r.slice(1) }; });
  // glossary cards: ask what each abbreviation stands for, with other meanings from the same card as the wrong choices
  const auto = (k) => { const r = tables(W.SCALES[k].body).flatMap((t) => t.rows).map((x) => [plain(x[0]), plain(x[1]).replace(/\s*(?:[;(]).*$/, "")]).filter((x) => x[0] && x[1]); const all = [...new Set(r.map((x) => x[1]))];
    return all.length < 4 ? [] : r.map(([a, m]) => ({ q: k.includes("donotuse") ? `What should you write in place of ${a}?` : `What does ${a} stand for?`, a: m, x: shuf(all.filter((v) => v !== m)).slice(0, 3), why: "" })); };
  const isGloss = (k) => /^s?abbr_/.test(k);
  const bank = (k) => (W.OB_GUIDE_Q || {})[k] || (isGloss(k) ? auto(k) : []);
  const has = (k) => !!W.SCALES[k] && bank(k).length >= 5;
  const mine = () => Object.keys(W.SCALES).filter((k) => [FIELD, "all"].includes(W.SCALES[k].field || "rt") && has(k));

  let G = null, FROM = "bin", MEM = false, SHOWN = {};
  const deal = (k) => { const b = shuf(bank(k)), n = Math.min(b.length, isGloss(k) ? 7 : 8, WO.clear(k).length); return { k, n, qs: b.slice(0, n).map((q) => ({ ...q, o: order([q.a, ...q.x]) })), i: 0, L: [], pick: null, fresh: -1, over: false }; };
  const top = (id) => requestAnimationFrame(() => requestAnimationFrame(() => { const el = document.getElementById(id); if (el) el.scrollIntoView({ block: "start" }); }));
  // a redraw starts at the top, so put the learner back where they were
  const keep = () => { const y = (document.querySelector(".binscroll") || {}).scrollTop || 0; requestAnimationFrame(() => { const el = document.querySelector(".binscroll"); if (el) el.scrollTop = y; }); };
  const open = (k) => { if (!has(k)) return false; if (S.page !== "guide") FROM = S.page === "guides" ? "guides" : S.page || "home"; G = deal(k); MEM = false; SHOWN = {}; S.scale = null; S.page = "guide"; top("sgTop"); };

  // team color rule (hub: how-to/study-guide-colors.md): adult deep teal, child sea-glass, infant shell pink, newborn dusty rose
  const age = (t) => { const m = /^(adult|child|infant|newborn)\b(?! and)/i.exec(plain(t)); return m ? `<span class="sgage ${m[1].toLowerCase()}">${t}</span>` : t; };
  function facts(k) {
    let n = 0;
    return tables(W.SCALES[k].body).map((t) => { const only = t.rows.every((r) => r.slice(1).every((c) => !plain(c)));
      const head = t.heads.map(plain), wide = head.length > 2;
      return `<section class="sgset">${head[0] && !only ? `<h3>${head[0]}${wide ? "" : head[1] ? ": " + head[1].toLowerCase().replace(/^(fio2|peep|rem|abg)/, (m) => m.toUpperCase()) : ""}</h3>` : only && head[0] ? `<h3>${head[0]}</h3>` : ""}<div class="sgcards${wide ? " wide" : ""}">${t.rows.map((r) => `<div class="sgcard"><b>${age(r[0])}</b>${r.slice(1).map((c, i) => { if (!plain(c)) return ""; const id = n++; const hid = MEM && !SHOWN[id];
        return `<p>${wide && head[i + 1] ? `<small>${age(head[i + 1])}</small>` : ""}${hid ? `<button type="button" class="sghid" data-act="sgshow" data-i="${id}" aria-label="Hidden. Show"></button>` : `<span>${c}</span>`}</p>`; }).join("")}</div>`).join("")}</div></section>`; }).join("");
  }
  function quiz() {
    const g = G, w = WO.of(g.k), right = g.L.filter(Boolean).length;
    if (g.over) { const all = right === g.n; return `<h2 id="sgQuiz">${right} of ${g.n} right</h2>${all ? `<div class="sgwin">${WO.badge(g.k)}<p><b>Perfect. The ${esc(w.name)} badge is yours.</b></p></div>` : `<p>Look over the facts above, then try a new set. A perfect set earns the badge.</p>`}<button type="button" class="gbig" data-act="sgagain">New set</button>`; }
    const q = g.qs[g.i], p = g.pick;
    return `<h2 id="sgQuiz">Light the path</h2><p class="ghelp">Question ${g.i + 1} of ${g.n}. ${right} right so far.</p><div class="sglamps" aria-hidden="true">${g.qs.map((_, i) => `<b class="${g.L[i] ? "on" : i === g.i && p == null ? "at" : ""}">${i + 1}</b>`).join("")}</div><p class="sgq">${esc(q.q)}</p><div class="gopts">${q.o.map((o, i) => `<button type="button" class="gopt${p == null ? "" : o === q.a ? " right" : i === p ? " wrong" : ""}" data-act="sgpick" data-i="${i}" ${p == null ? "" : "disabled"}>${esc(o)}</button>`).join("")}</div>
      ${p == null && W.OB_CALC.need(q) ? W.OB_CALC.html(g, "sgcalc", g.calcOpen !== false) : ""}${p == null ? "" : `<div aria-live="polite">${WO.verdict(q.o[p] === q.a, esc(q.a), esc(q.why), g.i + 1)}</div><button type="button" class="gbig" data-act="sgnext">${g.i === g.n - 1 ? "See score" : "Next question"}</button>`}`;
  }
  const bar = (t, sub) => `<header class="obtop asktop"><button type="button" class="askback" data-act="sgback" aria-label="Back"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg><span>Back</span></button><span class="wm">${t}<small>${sub}</small></span></header>`;
  const theme = () => W.OB_THEME ? W.OB_THEME() : "";
  function guidePage() {
    if (!G) { S.page = "guides"; return listPage(); }
    const k = G.k, c = W.SCALES[k], w = WO.of(k), got = WO.got()[WO.id(k)];
    return `<div class="ob ask bin gworld sg" style="${theme()}${WO.vars(k)}">${bar(esc(w.name), "Study guide")}<div class="obscroll askscroll binscroll"><div id="sgTop"></div>${WO.banner(k, G)}
      <div class="sghead"><div><h1>${c.title}</h1><p>${c.intro || ""}</p></div>${WO.badge(k, got ? "" : "dim")}</div>
      <div class="sgrow"><button type="button" class="gbig" data-act="sgquiz">Light the path</button><button type="button" class="binstyle" data-act="sgmem" aria-pressed="${MEM}">${MEM ? "Show everything" : "From memory"}</button></div>
      ${W.OB_HEAD3D && W.OB_HEAD3D.btn ? W.OB_HEAD3D.btn(k) : ""}${facts(k)}${c.note ? `<p class="sgnote"><b>Remember.</b> ${c.note}</p>` : ""}
      <section class="sgquiz">${quiz()}</section>
      <p class="ghelp">Source: ${c.src || "see the card"}. Draft, waiting for team review. For learning only.</p></div></div>`;
  }
  function listPage() {
    const ks = mine(), d = done(), by = {}; ks.forEach((k) => { (by[WO.id(k)] = by[WO.id(k)] || []).push(k); });
    const n = ks.filter((k) => d[k]).length, order = Object.keys(WO.WORLDS).filter((x) => by[x]).sort((a, b) => by[b].length - by[a].length);
    return `<div class="ob ask bin sg" style="${theme()}">${bar("Study guides", `${n} of ${ks.length} perfect`)}<div class="obscroll askscroll binscroll"><div id="sgTop"></div>${order.map((id) => { const k = by[id][0], w = WO.WORLDS[id];
      return `<section class="sgworld" style="--bay:${w.bay};--glass:${w.glass}"><div class="sgmap" style="background-image:url(${WO.ROOT}${id}-map.webp)"><h2>${esc(w.name)}</h2></div><ul>${by[id].map((x) => `<li><button type="button" data-act="sgopen" data-k="${x}"><span>${W.SCALES[x].title}</span><i class="${d[x] ? "on" : ""}" aria-label="${d[x] ? "Perfect score" : "Not perfect yet"}">★</i></button></li>`).join("")}</ul></section>`; }).join("")}</div></div>`;
  }
  W.PAGES = Object.assign(W.PAGES || {}, { guide: guidePage, guides: listPage });
  W.PAGE_ACTIONS = Object.assign(W.PAGE_ACTIONS || {}, {
    sgopen: (b) => open(b.dataset.k),
    sglist: () => { S.page = "guides"; S.scale = null; top("sgTop"); },
    sgback: () => { if (S.page === "guide") { const f = FROM; G = null; S.page = f; } else S.page = "bin"; },
    sgmem: () => { keep(); MEM = !MEM; SHOWN = {}; },
    sgshow: (b) => { keep(); SHOWN[b.dataset.i] = 1; },
    sgquiz: () => { top("sgQuiz"); },
    sgpick: (b) => { const g = G; if (!g || g.pick != null) return false; g.pick = +b.dataset.i; const ok = g.qs[g.i].o[g.pick] === g.qs[g.i].a; g.L[g.i] = ok; g.fresh = ok ? g.i : -1; top("sgQuiz"); },
    sgnext: () => { const g = G; g.pick = null; g.fresh = -1; g.calc = ""; g.calcDone = false; if (++g.i >= g.n) { g.over = true; if (g.L.every(Boolean)) { WO.earn(g.k); const d = done(); d[g.k] = 1; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} top("sgTop"); return; } } top("sgQuiz"); },
    sgcalc: (b) => { W.OB_CALC.key(G, b.dataset.v); return false; },
    sgagain: () => { G = deal(G.k); top("sgQuiz"); },
  });
  document.addEventListener("toggle", (e) => { if (G && e.target.classList && e.target.classList.contains("gcalc")) G.calcOpen = e.target.open; }, true);
  W.OB_GUIDES = { has, mine, bank, open, state: () => G,
    link: (k) => `<button type="button" class="sglink" data-act="sgopen" data-k="${k}" style="background-image:linear-gradient(90deg,#0b2036e6,#0b203699 60%,#0b203633),url(${WO.ROOT}${WO.id(k)}-map.webp)"><b>Study guide</b><span>${esc(WO.of(k).name)}</span></button>`,
    door: () => `<button type="button" class="sglink big" data-act="sglist" style="background-image:linear-gradient(90deg,#0b2036e6,#0b203699 60%,#0b203633),url(${WO.ROOT}${WO.id(mine()[0])}-map.webp)"><b>All study guides</b><span>${mine().length} topics, each on a painted map</span></button>` };

  const css = document.createElement("style");
  css.textContent = `
.sg h1, .sg h2, .sg h3 { font-family: "Fredoka", var(--font); font-weight: 600; margin: 0; line-height: 1.12; color: var(--bay); text-wrap: balance; } .sg h1 { font-size: 27px; overflow-wrap: anywhere; } .sg h2 { font-size: 26px; } .sg h3 { font-size: 20px; }
.sg .askscroll { background: var(--glass, #E4F1F0); gap: 16px; color: #14303C; }
.sghead { display: grid; grid-template-columns: minmax(0, 1fr) 88px; gap: 10px; align-items: center; } .sghead p { margin: 6px 0 0; font-size: 16px; line-height: 1.4; } .sghead .wbadge { width: 88px; }
.sgrow { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .sgrow .gbig { background: #dca83e; color: #2b1d00; } .sgrow .binstyle { min-height: 54px; font-size: 16px; }
.sgset { display: grid; gap: 10px; } .sgcards { display: grid; gap: 8px; } .sgcard { background: #fff; border-radius: 14px; padding: 12px 14px; display: grid; gap: 6px; }
.sgcard > b { font-size: 17px; line-height: 1.25; color: var(--bay); } .sgcard p { margin: 0; font-size: 16px; line-height: 1.4; font-weight: 600; } .sgcard small { display: block; font-size: 14px; font-weight: 400; color: #4F6B75; }
.sghid { display: block; width: 100%; min-height: 44px; border: 2px dashed #8fa9b3; border-radius: 10px; background: #eef4f6; cursor: pointer; } .sghid::after { content: "Tap to check"; color: #3f5b66; font: 600 14px var(--font); }
.sgage { display: inline-block; border-radius: 8px; padding: 2px 10px; font-weight: 700; } .sgage.adult { background: #094A61; color: #fff; } .sgage.child { background: #A9DCD8; color: #094A61; } .sgage.infant { background: #E3BFBA; color: #093D50; } .sgage.newborn { background: #8A4B55; color: #fff; }
.sgnote { margin: 0; background: #fff; border-radius: 14px; padding: 12px 14px; font-size: 16px; line-height: 1.45; border-top: 4px solid #dca83e; }
.sgquiz { background: var(--bay); border-radius: 18px; padding: 18px 16px; display: grid; gap: 12px; } .sgquiz h2, .sgquiz .ghelp, .sgquiz > p { color: #fff; margin: 0; } .sgquiz h2 { scroll-margin-top: 14px; } .sgq { font-size: 19px; line-height: 1.35; font-weight: 700; }
.sgquiz .gopt:not(.right):not(.wrong):disabled { opacity: .82; } .sglamps { display: flex; gap: 7px; } .sglamps b { width: 27px; height: 27px; border-radius: 50%; border: 2px solid #ffffff99; color: #fff; display: grid; place-items: center; font-size: 14px; line-height: 1; } .sglamps .at { border-color: #ffd873; } .sglamps .on { background: #ffd873; border-color: #ffd873; color: #3a2100; box-shadow: 0 0 10px 3px #ffb84a; }
.sgquiz .gbig { background: #dca83e; color: #2b1d00; } .sgwin { text-align: center; color: #fff; } .sgwin p { margin: 8px 0 0; font-size: 18px; }
.sgworld { background: #fff; border-radius: 18px; overflow: hidden; flex: none; } .sgmap { aspect-ratio: 1736 / 560; background: center 62% / cover; display: flex; align-items: flex-end; } .sgmap h2 { color: #fff; background: #0b2036d9; padding: 5px 16px 6px; border-radius: 0 12px 0 0; font-size: 23px; }
.sgworld ul { list-style: none; margin: 0; padding: 4px 0; } .sgworld li + li { border-top: 1px solid #E1E9EC; } .sgworld li button { width: 100%; min-height: 50px; display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 9px 16px; border: 0; background: none; font: 600 16px/1.3 var(--font); color: #14303C; text-align: left; cursor: pointer; }
.sgworld i { font-style: normal; font-size: 22px; line-height: 1; color: #B9C7CD; } .sgworld i.on { color: #C98A12; }
.sglink { display: flex; flex-direction: column; justify-content: center; gap: 2px; width: 100%; min-height: 64px; padding: 10px 16px; border: 0; border-radius: 14px; background-size: cover; background-position: center 55%; color: #fff; text-align: left; font: 600 14px/1.25 var(--font); cursor: pointer; margin: 0 0 8px; } .sglink b { font: 600 20px/1.15 "Fredoka", var(--font); } .sglink.big { min-height: 96px; } .sglink.big b { font-size: 25px; } .bincard .sglink { margin: 0; }
@media (min-width: 700px) { .sgcards { grid-template-columns: 1fr 1fr; } }`;
  document.head.appendChild(css);
})();

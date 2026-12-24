/* How each real exam is built: the ONE place for exam percentages (charts, Suggested focus and the feature tour all read this).
   Checked against the testing boards' own outlines on Dec 23, 2026. Recheck every 3 months.
   n = scored questions. CNA uses the board's printed percentages. Task names are in our own words.
   RRT:   NBRC RT Detailed Content Outline, January 2027 (Breadth counts only; the 60 Depth items are set by type of patient, not by domain)
   SDS:   NBRC SDS Detailed Content Outline, September 2023
   RPSGT: BRPT exam blueprint (150 scored; the middle of each range)
   CNA:   NNAAP written exam outline, April 2024 (Credentia; printed in the Southern California handbook, August 2024) */
(() => {
  // bank = questions written for the finished app (Dec 23: CRT/RRT 2,023, SDS 2,106, RPSGT 1,963, CNA 2,023). Say "more than 2,000" for RPSGT once it gets there.
  const X = {
    RRT: { board: "NBRC", exam: "Respiratory Therapy exam", items: 185, scored: 160, time: "4 hours", of: "the Breadth questions", ofs: "Breadth",
      bank: "more than 2,000", src: "NBRC outline, starting January 2027.", note: "Shares are for the 100 Breadth questions. The 60 Depth questions are planned by type of patient instead.",
      doms: [["I", "Patient data", "Read the chart, assess the patient, and make sense of test results."], ["II", "Devices and safety", "Set up and fix equipment, and keep patients safe from infection."], ["III", "Treating the patient", "Give care, watch the response, and change the plan."]],
      tasks: { "I-A": ["Patient record", 3], "I-B": ["Clinical assessment", 6], "I-C": ["Doing tests and procedures", 5], "I-D": ["Reading the results", 7], "I-E": ["Recommending tests", 4], "II-A": ["Troubleshooting devices", 19], "II-B": ["Infection control, safety, quality", 6], "III-A": ["Airway care", 6], "III-B": ["Airway clearance, lung expansion", 4], "III-C": ["Oxygenation and ventilation", 10], "III-D": ["Medications and gases", 3], "III-E": ["Changing the care plan", 10], "III-F": ["Evidence-based practice", 3], "III-G": ["High-risk situations", 5], "III-H": ["Assisting with procedures", 4], "III-I": ["Team, patients and families", 5] },
      eg: ["Treating the patient", "Oxygenation and ventilation", "Mechanical ventilation"], big: "II-A" },
    SDS: { board: "NBRC", exam: "Sleep Disorders Specialty exam", items: 180, scored: 160, time: "4 hours", bank: "more than 2,000", src: "NBRC outline, September 2023.",
      doms: [["I", "Before the test", "Spot patients at risk, and get the study ready."], ["II", "During the test", "Keep signals clean, and give therapy overnight."], ["III", "Study analysis", "Stage sleep, find events, and report the numbers."], ["IV", "Running the lab", "Look after data, equipment and quality."], ["V", "Treatment plan", "Plan treatment, start it, and check it’s working."]],
      tasks: { "I-A": ["At-risk patients", 12], "I-B": ["Study preparations", 17], "II-A": ["Keeping signals clean", 4], "II-B": ["Therapy during testing", 28], "II-C": ["Ending the study", 5], "III-A": ["Record review", 2], "III-B": ["Sleep staging", 8], "III-C": ["Finding sleep events", 27], "III-D": ["Reporting sleep events", 16], "IV-A": ["Data and equipment", 4], "IV-B": ["Management", 4], "V-A": ["Making the plan", 9], "V-B": ["Starting treatment", 9], "V-C": ["Checking treatment", 15] },
      eg: ["Study analysis", "Finding sleep events", "Respiratory events"], big: "II-B" },
    RPSGT: { board: "BRPT", exam: "RPSGT exam", items: 175, scored: 150, time: "3 hours", bank: "more than 2,000", src: "BRPT exam blueprint.", note: "BRPT gives a range for each task, so these use the middle of the range.",
      doms: [["1", "Patient care and teaching", "Take the history, teach the patient, and support therapy."], ["2", "Preparing and running the study", "Hook up, calibrate, and respond through the night."], ["3", "Scoring and reporting", "Score adults and children, and check the report."], ["4", "Treatment", "Titrate PAP, and use oxygen and other therapies."]],
      tasks: { "1-A": ["Patient information, assessment", 12], "1-B": ["Teaching patients and caregivers", 9], "1-C": ["Therapy support", 9], "2-A": ["Technical preparation", 14], "2-B": ["Procedures and guidelines", 13], "2-C": ["Identify, respond, document", 14], "3-A": ["Scoring adult studies", 20], "3-B": ["Scoring children and infants", 8], "3-C": ["Making and checking the report", 10], "4-A": ["PAP therapy", 26], "4-B": ["Other therapies", 10], "4-C": ["Oxygen therapy", 5] },
      eg: ["Scoring and reporting", "Scoring adult studies", "Sleep staging"], big: "4-A" },
    CNA: { board: "Credentia", exam: "NNAAP written exam", items: 70, scored: 60, time: "2 hours", pct: true, bank: "more than 2,000", src: "NNAAP outline, April 2024.", note: "Some California sites give another company’s test, with a different mix. Ask your school which one you’ll take.",
      doms: [["I", "Physical care", "Daily care, infection control, safety and vital signs."], ["II", "Emotional and spiritual care", "Support feelings, mental health, faith and culture."], ["III", "Your role as a nurse aide", "Communicate, protect rights, and work with the team."]],
      tasks: { "I-A": ["Activities of daily living", 22], "I-B": ["Basic nursing skills", 35], "I-C": ["Self-care and independence", 7], "II-A": ["Emotional and mental health", 8], "II-B": ["Spiritual and cultural needs", 2], "III-A": ["Communication", 7], "III-B": ["Client rights", 8], "III-C": ["Legal and ethical behavior", 5], "III-D": ["Health care team member", 6] },
      eg: ["Physical care", "Basic nursing skills", "Infection control"], big: "I-B" },
  };
  const o = X[(window.EXAM || "RRT").toUpperCase()]; if (!o) return;
  const sum = Object.values(o.tasks).reduce((a, t) => a + t[1], 0), W = {};
  for (const k in o.tasks) W[k] = o.tasks[k][1] / sum * 100;
  o.pc = (k) => Math.round(W[k]); o.dom = (d) => Math.round(Object.keys(W).filter((k) => k.split("-")[0] === d).reduce((a, k) => a + W[k], 0));
  // How many of n questions each task should get, in the same proportions as the real exam. Split by domain first, then by task,
  // so the totals always add up to n and every domain gets at least one question.
  const share = (n, w, min) => { const K = Object.keys(w), tot = K.reduce((a, k) => a + w[k], 0), c = {}, x = {}; K.forEach((k) => { x[k] = w[k] / tot * n; c[k] = Math.floor(x[k] + 1e-9); });
    let left = n - K.reduce((a, k) => a + c[k], 0); K.slice().sort((p, q) => (x[q] - c[q]) - (x[p] - c[p])).forEach((k) => { if (left > 0) { c[k]++; left--; } });
    if (min && n >= K.length) K.forEach((k) => { if (!c[k]) { const big = K.reduce((a, q) => (c[q] > c[a] ? q : a), K[0]); c[big]--; c[k] = 1; } });
    return c; };
  o.split = (n) => { const dw = {}, out = {}; for (const k in W) { const d = k.split("-")[0]; dw[d] = (dw[d] || 0) + W[k]; } const dc = share(n, dw, true);
    for (const d in dw) { const tw = {}; for (const k in W) if (k.split("-")[0] === d) tw[k] = W[k]; Object.assign(out, share(dc[d], tw)); } return out; };
  // A mixed set of n questions (positions in QS): each task gets its share, new questions first, shuffled. Short tasks are topped up from the rest.
  window.OB_MIX = (n, from) => {
    const shuf = (a) => a.map((v) => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map((p) => p[1]), fresh = (a) => { const m = shuf(a), t = (i) => !ST[QS[i].id]; return m.filter(t).concat(m.filter((i) => !t(i))); }, rev = (i) => typeof RL !== "undefined" && !!RL[QS[i].id];
    // about a quarter of each task's share comes from the review list, when there is one
    const take = (a, k) => { const r = shuf(a.filter(rev)).slice(0, Math.floor(k / 4 + Math.random())), h = new Set(r); return r.slice(0, k).concat(fresh(a.filter((i) => !h.has(i))).slice(0, Math.max(0, k - r.length))); };
    const c = o.split(n), by = {}; from.forEach((i) => { (by[QS[i].sec] = by[QS[i].sec] || []).push(i); });
    const got = Object.keys(by).flatMap((k) => take(by[k], c[k] || 0)), have = new Set(got);
    return shuf(got.concat(fresh(from.filter((i) => !have.has(i))).slice(0, Math.max(0, n - got.length)))); };
  window.EXAM_OUTLINE = o; window.EXAM_WEIGHTS = W; window.EXAM_OF = o.of || "the exam"; window.EXAM_OFS = o.ofs || "exam";
})();

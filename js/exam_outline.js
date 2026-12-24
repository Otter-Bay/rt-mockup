/* How each real exam is built: the ONE place for exam percentages (charts, Suggested focus and the feature tour all read this).
   Checked against the testing boards' own outlines on Dec 23, 2026. Recheck every 3 months.
   n = scored questions. CNA uses the board's printed percentages. Task names are in our own words.
   RRT:   NBRC RT Detailed Content Outline, January 2027 (Breadth counts only; NBRC doesn't publish how the 60 Depth items are spread)
   SDS:   NBRC SDS Detailed Content Outline, September 2023
   RPSGT: BRPT exam blueprint (150 scored; the middle of each range)
   CNA:   NNAAP written exam outline, April 2024 (Credentia; printed in the Southern California handbook, August 2024) */
(() => {
  const X = {
    RRT: { board: "NBRC", exam: "Respiratory Therapy exam", items: 185, scored: 160, time: "4 hours", of: "the Breadth questions", ofs: "Breadth",
      src: "NBRC outline, starting January 2027.", note: "Shares are for the 100 Breadth questions. Another 60 Depth questions follow patient cases, and NBRC doesn’t say how those are spread.",
      doms: [["I", "Patient data", "Read the chart, assess the patient, and make sense of test results."], ["II", "Devices and safety", "Set up and fix equipment, and keep patients safe from infection."], ["III", "Treating the patient", "Give care, watch the response, and change the plan."]],
      tasks: { "I-A": ["Patient record", 3], "I-B": ["Clinical assessment", 6], "I-C": ["Doing tests and procedures", 5], "I-D": ["Reading the results", 7], "I-E": ["Recommending tests", 4], "II-A": ["Troubleshooting devices", 19], "II-B": ["Infection control, safety, quality", 6], "III-A": ["Airway care", 6], "III-B": ["Airway clearance, lung expansion", 4], "III-C": ["Oxygenation and ventilation", 10], "III-D": ["Medications and gases", 3], "III-E": ["Changing the care plan", 10], "III-F": ["Evidence-based practice", 3], "III-G": ["High-risk situations", 5], "III-H": ["Assisting with procedures", 4], "III-I": ["Team, patients and families", 5] },
      eg: ["Treating the patient", "Oxygenation and ventilation", "Mechanical ventilation"], big: "II-A" },
    SDS: { board: "NBRC", exam: "Sleep Disorders Specialty exam", items: 180, scored: 160, time: "4 hours", src: "NBRC outline, September 2023.",
      doms: [["I", "Before the test", "Spot patients at risk, and get the study ready."], ["II", "During the test", "Keep signals clean, and give therapy overnight."], ["III", "Study analysis", "Stage sleep, find events, and report the numbers."], ["IV", "Running the lab", "Look after data, equipment and quality."], ["V", "Treatment plan", "Plan treatment, start it, and check it’s working."]],
      tasks: { "I-A": ["At-risk patients", 12], "I-B": ["Study preparations", 17], "II-A": ["Keeping signals clean", 4], "II-B": ["Therapy during testing", 28], "II-C": ["Ending the study", 5], "III-A": ["Record review", 2], "III-B": ["Sleep staging", 8], "III-C": ["Finding sleep events", 27], "III-D": ["Reporting sleep events", 16], "IV-A": ["Data and equipment", 4], "IV-B": ["Management", 4], "V-A": ["Making the plan", 9], "V-B": ["Starting treatment", 9], "V-C": ["Checking treatment", 15] },
      eg: ["Study analysis", "Finding sleep events", "Respiratory events"], big: "II-B" },
    RPSGT: { board: "BRPT", exam: "RPSGT exam", items: 175, scored: 150, time: "3 hours", src: "BRPT exam blueprint.", note: "BRPT gives a range for each task, so these use the middle of the range.",
      doms: [["1", "Patient care and teaching", "Take the history, teach the patient, and support therapy."], ["2", "Preparing and running the study", "Hook up, calibrate, and respond through the night."], ["3", "Scoring and reporting", "Score adults and children, and check the report."], ["4", "Treatment", "Titrate PAP, and use oxygen and other therapies."]],
      tasks: { "1-A": ["Patient information, assessment", 12], "1-B": ["Teaching patients and caregivers", 9], "1-C": ["Therapy support", 9], "2-A": ["Technical preparation", 14], "2-B": ["Procedures and guidelines", 13], "2-C": ["Identify, respond, document", 14], "3-A": ["Scoring adult studies", 20], "3-B": ["Scoring children and infants", 8], "3-C": ["Making and checking the report", 10], "4-A": ["PAP therapy", 26], "4-B": ["Other therapies", 10], "4-C": ["Oxygen therapy", 5] },
      eg: ["Scoring and reporting", "Scoring adult studies", "Sleep staging"], big: "4-A" },
    CNA: { board: "Credentia", exam: "NNAAP written exam", items: 70, scored: 60, time: "2 hours", pct: true, src: "NNAAP outline, April 2024.", note: "Some California sites give another company’s test, with a different mix. Ask your school which one you’ll take.",
      doms: [["I", "Physical care", "Daily care, infection control, safety and vital signs."], ["II", "Emotional and spiritual care", "Support feelings, mental health, faith and culture."], ["III", "Your role as a nurse aide", "Communicate, protect rights, and work with the team."]],
      tasks: { "I-A": ["Activities of daily living", 22], "I-B": ["Basic nursing skills", 35], "I-C": ["Self-care and independence", 7], "II-A": ["Emotional and mental health", 8], "II-B": ["Spiritual and cultural needs", 2], "III-A": ["Communication", 7], "III-B": ["Client rights", 8], "III-C": ["Legal and ethical behavior", 5], "III-D": ["Health care team member", 6] },
      eg: ["Physical care", "Basic nursing skills", "Infection control"], big: "I-B" },
  };
  const o = X[(window.EXAM || "RRT").toUpperCase()]; if (!o) return;
  const sum = Object.values(o.tasks).reduce((a, t) => a + t[1], 0), W = {};
  for (const k in o.tasks) W[k] = o.tasks[k][1] / sum * 100;
  o.pc = (k) => Math.round(W[k]); o.dom = (d) => Math.round(Object.keys(W).filter((k) => k.split("-")[0] === d).reduce((a, k) => a + W[k], 0));
  window.EXAM_OUTLINE = o; window.EXAM_WEIGHTS = W; window.EXAM_OF = o.of || "the exam"; window.EXAM_OFS = o.ofs || "exam";
})();

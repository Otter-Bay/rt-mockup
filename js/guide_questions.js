/* Practice questions for the painted study guides (Ken, Dec 21). Every fact comes from that topic's own card, so change the card and
   these together. One line per question: question | right answer | wrong | wrong | wrong | why (optional). Draft: waiting for team review. */
(function () {
  const Q = {
// ===== Respiratory =====
apgar: `The body is pink and the hands and feet are blue. What’s the color score? | 1 | 0 | 2 | Not scored | Only pink all over scores 2.
Heart rate is 92. What’s the pulse score? | 1 | 0 | 2 | Not scored | Below 100 scores 1.
When is every baby scored? | 1 and 5 minutes | Birth and 1 minute | 5 and 10 minutes | Only if the baby looks sick
The 5-minute score is 5. What next? | Score every 5 minutes, up to 20 | Stop scoring | Score again in 1 hour | Score every minute | A 5-minute score below 7 is repeated.
A total of 5 means what? | Moderately abnormal | Reassuring | Low | Normal | 4 to 6 is moderately abnormal.
The baby isn’t breathing at 20 seconds. What comes first? | Start resuscitation | Wait for the 1-minute score | Give the score early | Score only the color | Help is never delayed for a score.
Slow, irregular breathing with a weak cry scores what? | 1 | 0 | 2 | 3`,
borg: `A Borg rating of 3 means what? | Moderate | Slight | Severe | Maximal
A Borg rating of 5 means what? | Severe | Moderate | Slight | Maximal
What number means maximal breathlessness? | 10 | 5 | 7 | 9
Who gives the Borg rating? | The patient | The therapist | The family | The oximeter
Which test often uses the Borg scale? | 6-minute walk test | Sweat test | L/S ratio | Spirometry calibration
A Borg rating of 0 means what? | Nothing at all | Very slight | Just noticeable | Moderate`,
gcs: `Opens eyes to pain, incomprehensible sounds, withdraws from pain. What’s the GCS? | 8 | 6 | 7 | 9 | 2 + 2 + 4 = 8.
What’s the lowest possible GCS? | 3 | 0 | 1 | 5 | Each part scores at least 1.
Abnormal flexion (decorticate) scores what for motor? | 3 | 2 | 4 | 5
Extension (decerebrate) scores what for motor? | 2 | 1 | 3 | 4
At what GCS does the patient usually lose airway protection? | 8 or less | 10 or less | 12 or less | 14 or less
Confused speech scores what for verbal? | 4 | 2 | 3 | 5
Localizes pain scores what for motor? | 5 | 3 | 4 | 6`,
rass: `The patient pulls at tubes and catheters. What’s the RASS? | +3 | +1 | +2 | +4
No response to voice, but moves to physical stimulation. What’s the RASS? | −4 | −2 | −3 | −5
What RASS target is common for ventilated adults? | −2 to 0 | −5 to −4 | +1 to +2 | −4 to −3
What do you do first when scoring RASS? | Observe the patient | Call the patient’s name | Rub the sternum | Give a sedative
Briefly wakes to voice for less than 10 seconds. What’s the RASS? | −2 | −1 | −3 | −4
Alert and calm is what RASS? | 0 | +1 | −1 | +2
Moves or opens eyes to voice but makes no eye contact. What’s the RASS? | −3 | −1 | −2 | −4`,
berlin: `PaO2/FIO2 is 150 on PEEP 8. How severe is the ARDS? | Moderate | Mild | Severe | Not ARDS | Moderate is above 100 to 200.
PaO2/FIO2 is 80. How severe is the ARDS? | Severe | Mild | Moderate | Not ARDS
What’s the least PEEP or CPAP needed to grade ARDS? | 5 cm H2O | 0 cm H2O | 10 cm H2O | 15 cm H2O
How soon after the insult must ARDS appear? | Within 1 week | Within 1 month | Within 2 weeks | Any time
Which chest image fits ARDS? | Bilateral opacities | One-sided effusion | Clear lungs | A single nodule
What must be ruled out as the full cause of the edema? | Heart failure or fluid overload | Pneumonia | Sepsis | Aspiration
How many Berlin criteria must be met? | All four | Any one | Any two | Any three`,
gold: `FEV1 is 45% predicted with FEV1/FVC 0.60. Which GOLD grade? | GOLD 3 | GOLD 1 | GOLD 2 | GOLD 4 | 30% to 49% is severe.
What ratio is required for COPD by GOLD? | FEV1/FVC below 0.70 | FEV1/FVC below 0.90 | FEV1/FVC above 0.80 | FVC below 80%
Is the ratio measured before or after a bronchodilator? | After | Before | Either one | Neither
FEV1 of 25% predicted is which grade? | GOLD 4 | GOLD 1 | GOLD 2 | GOLD 3
One exacerbation that needed a hospital stay puts the patient in which group? | E | A | B | None
What does the A/B/E group guide? | Initial drug therapy | The airflow grade | The oxygen flow | The cuff pressure
FEV1 of 60% predicted is which grade? | GOLD 2 | GOLD 1 | GOLD 3 | GOLD 4`,
naepp: `Symptoms every day, night awakenings twice a week, FEV1 70%. How severe? | Moderate persistent | Intermittent | Mild persistent | Severe persistent
FEV1 is 55% predicted. How severe? | Severe persistent | Intermittent | Mild persistent | Moderate persistent
Symptoms 2 days a week or less is which class? | Intermittent | Mild persistent | Moderate persistent | Severe persistent
Features fall in different classes. How do you classify? | By the most severe feature | By the mildest feature | By the average | By FEV1 only
Night awakenings 3 to 4 times a month fits which class? | Mild persistent | Intermittent | Moderate persistent | Severe persistent
Quick-relief inhaler use several times a day fits which class? | Severe persistent | Intermittent | Mild persistent | Moderate persistent`,
mallampati: `You see only the hard palate. Which class? | IV | I | II | III
Which classes predict a hard laryngoscopy? | III and IV | I and II | II only | I only
You see soft palate, fauces, uvula and tonsillar pillars. Which class? | I | II | III | IV
You see the soft palate and only the base of the uvula. Which class? | III | I | II | IV
How should the patient sit for this check? | Upright | Flat | On the left side | Head down
What should the patient do during the check? | Open wide, tongue out, no sound | Say “ahh” with the tongue in | Cough | Hold a breath`,
ahi: `AHI is 22. How severe is it in an adult? | Moderate | Normal | Mild | Severe
AHI is 8. How severe is it in an adult? | Mild | Normal | Moderate | Severe
What AHI is severe in adults? | 30 or more | 5 or more | 10 or more | 15 or more
What does AHI count? | Apneas and hypopneas per hour of sleep | Arousals per hour | Leg movements per hour | Apneas per night
What AHI is abnormal in most pediatric criteria? | Above 1 | Above 5 | Above 10 | Above 15
AHI of 4 in an adult is what? | Normal | Mild | Moderate | Severe`,
spaulding: `A bronchoscope needs at least what? | High-level disinfection | Low-level disinfection | Sterile wipes only | Soap and water only | It touches mucous membranes, so it’s semicritical.
A stethoscope is which category? | Noncritical | Critical | Semicritical | Sterile
What always comes before disinfection or sterilization? | Thorough cleaning | Air drying | Wrapping | Labeling
An intravascular catheter needs what? | Sterilization | High-level disinfection | Low-level disinfection | An alcohol wipe
What makes an item semicritical? | It touches mucous membranes or broken skin | It touches intact skin | It enters the blood | It touches nothing
A pulse oximeter probe needs at least what? | Low-level disinfection | High-level disinfection | Sterilization | No processing`,
ls: `What L/S ratio means mature lungs? | 2:1 or higher | 1:1 | 1.2:1 | 1.5:1
What does a ratio below 1.5:1 mean? | High risk of RDS | Mature lungs | Infection | Low risk of RDS
Which mothers can have a baby with RDS even at 2:1? | Mothers with diabetes | Mothers with asthma | Mothers over 30 | Mothers with anemia
What else in amniotic fluid supports lung maturity? | Phosphatidylglycerol (PG) | Meconium | Glucose | Bilirubin
Where is the L/S ratio measured? | Amniotic fluid | Cord blood | Maternal blood | Newborn urine
A ratio of 1.7:1 is what? | Borderline | Mature | Immature | Invalid`,
ardsnet: `What’s the oxygenation goal? | PaO2 55 to 80 or SpO2 88% to 95% | PaO2 100 or more | SpO2 100% | PaO2 40 to 50
What PEEP pairs with FIO2 0.60 on the lower PEEP table? | 10 | 5 | 14 | 18
What PEEP pairs with FIO2 0.40? | 5 to 8 | 10 | 14 | 18 to 24
What PEEP pairs with FIO2 1.0? | 18 to 24 | 5 to 8 | 8 to 10 | 10 to 14
How should you move on the table? | One step at a time | Two steps at a time | FIO2 first, then all the PEEP | Straight to the top
What PEEP pairs with FIO2 0.30? | 5 | 8 | 10 | 14`,
abg: `What’s the normal pH? | 7.35 to 7.45 | 7.25 to 7.35 | 7.30 to 7.50 | 7.45 to 7.55
pH 7.28, PaCO2 60, HCO3 26. What is it? | Acute respiratory acidosis | Metabolic acidosis | Respiratory alkalosis | Metabolic alkalosis
pH 7.30, PaCO2 30, HCO3 14. What is it? | Partially compensated metabolic acidosis | Respiratory acidosis | Respiratory alkalosis | Metabolic alkalosis
What’s the normal HCO3? | 22 to 26 mEq/L | 12 to 16 mEq/L | 18 to 22 mEq/L | 28 to 32 mEq/L
HCO3 is 12 in metabolic acidosis. What PaCO2 do you expect? | About 26 | About 16 | About 36 | About 46 | 1.5 × 12 + 8 = 26, plus or minus 2.
What’s a normal anion gap? | About 8 to 12 | About 0 to 2 | About 20 to 25 | About 30 to 35
pH 7.52, PaCO2 28, HCO3 23. What is it? | Acute respiratory alkalosis | Metabolic alkalosis | Metabolic acidosis | Respiratory acidosis`,
oxy: `PaO2 is 80 on FIO2 0.40. What’s the P/F ratio? | 200 | 32 | 120 | 320 | 80 ÷ 0.40 = 200.
What’s PAO2 at sea level on room air? | About 100 mm Hg | About 40 mm Hg | About 60 mm Hg | About 150 mm Hg
Which problem has a normal A–a gradient? | Pure hypoventilation | Shunt | V/Q mismatch | Diffusion problem
Mean airway pressure 15, FIO2 0.80, PaO2 60. What’s the OI? | 20 | 12 | 5 | 30 | 15 × 0.80 × 100 ÷ 60 = 20.
What OI is a common ECMO threshold in neonates? | 40 or more | 5 or more | 10 or more | 15 or more
What P/F ratio is normal? | About 400 to 500 | About 100 to 150 | About 200 to 250 | About 700 to 800`,
o2dev: `A cannula at 3 L/min gives about what O2? | 32% | 24% | 28% | 40% | 20 + 4 × 3 = 32.
What’s the lowest flow for a simple mask? | 5 L/min | 1 L/min | 2 L/min | 3 L/min | Less than 5 lets CO2 build up.
What O2 does a simple mask give? | 35% to 50% | 21% to 24% | 24% to 30% | 80% to 100%
What O2 does a nonrebreather give? | 60% to 80% or more | 24% to 44% | 28% to 35% | 35% to 50%
Air-entrainment mask, 40% (3:1) at 8 L/min. What’s the total flow? | 32 L/min | 11 L/min | 24 L/min | 40 L/min | 4 parts × 8 = 32.
What air-to-O2 ratio gives 60%? | 1:1 | 3:1 | 5:1 | 10:1
How should the nonrebreather bag look? | It stays inflated | It empties with each breath | It stays flat | It fills only on a breath out
What O2 does a partial rebreather give? | 40% to 70% | 21% to 28% | 24% to 35% | 90% to 100%`,
cylinder: `E cylinder, 2,000 psig, 4 L/min. How long will it last? | About 140 minutes | About 70 minutes | About 280 minutes | About 500 minutes | 2,000 × 0.28 ÷ 4 = 140.
What’s the factor for an E cylinder? | 0.28 | 0.16 | 1.56 | 3.14
What’s the factor for an H or K cylinder? | 3.14 | 0.16 | 0.28 | 1.56
What does a full cylinder read? | About 2,200 psig | About 50 psig | About 500 psig | About 5,000 psig
H cylinder, 1,000 psig, 10 L/min. How long will it last? | About 314 minutes | About 28 minutes | About 156 minutes | About 628 minutes | 1,000 × 3.14 ÷ 10 = 314.
Why subtract a safety reserve? | So the cylinder doesn’t run empty | To lower the FIO2 | To warm the gas | To keep the flow accurate`,
ventcalc: `VT 500, plateau 25, PEEP 5. What’s the static compliance? | 25 mL/cm H2O | 17 mL/cm H2O | 20 mL/cm H2O | 50 mL/cm H2O | 500 ÷ (25 − 5) = 25.
Rate 12, PaCO2 50, goal 40. What’s the new rate? | 15 | 10 | 13 | 18 | 12 × 50 ÷ 40 = 15.
PIP rises and plateau stays the same. What changed? | Resistance went up | Compliance went up | Compliance fell | Nothing
PIP and plateau both rise. What changed? | Compliance fell | Resistance fell | Compliance rose | The cuff leaked
What’s the plateau pressure limit? | 30 cm H2O or less | 15 cm H2O or less | 45 cm H2O or less | 60 cm H2O or less
A man is 70 inches tall. What’s his PBW? | 73 kg | 50 kg | 68 kg | 80 kg | 50 + 2.3 × 10 = 73.
PIP 35, plateau 25, flow 60 L/min. What’s the airway resistance? | 10 | 5 | 20 | 35 | 60 L/min is 1 L/sec. (35 − 25) ÷ 1 = 10.`,
weaning: `Rate 30, VT 300 mL. What’s the RSBI? | 100 | 9 | 90 | 150 | 30 ÷ 0.3 = 100.
What RSBI favors weaning? | Below 105 | Above 105 | Above 150 | Above 200
Which MIP favors weaning? | −35 cm H2O | −5 cm H2O | −10 cm H2O | −15 cm H2O
How long is a breathing trial? | 30 to 120 minutes | 1 to 5 minutes | 6 to 8 hours | 24 hours
When should you stop the trial? | Rate above 35 | Rate of 22 | SpO2 of 95% | Heart rate of 88
Almost no leak on the cuff leak test. What’s the worry? | Stridor after extubation | Low compliance | Oxygen toxicity | A ruptured cuff
The patient passes the trial. What else matters before extubation? | Can protect the airway | Has a PaO2 of 100 | Is fully sedated | Has a normal weight`,
pft: `FEV1/FVC is low and TLC is normal. Which pattern? | Obstructive | Restrictive | Mixed | Normal
FEV1/FVC is normal and TLC is 65% predicted. Which pattern? | Restrictive | Obstructive | Mixed | Normal
How often is the 3-L syringe check done? | Daily | Weekly | Monthly | Yearly
The two best FVC values must be within what? | 150 mL | 25 mL | 500 mL | 1 L
What’s the classic bronchodilator response? | Up 12% and 200 mL | Up 2% and 50 mL | Up 5% and 100 mL | Up 50% and 1 L
Which one lowers DLCO? | Emphysema | Polycythemia | Asthma | Pulmonary hemorrhage
Which one proves restriction? | Low TLC | Low FEV1 | Low FVC alone | Low peak flow`,
nrp: `When do you start chest compressions? | HR below 60 after 30 seconds of good PPV | HR below 100 at birth | SpO2 below 80% at 1 minute | Any apnea
What’s the target SpO2 at 5 minutes? | 80% to 85% | 60% to 65% | 70% to 75% | 95% to 100%
What’s the compression-to-breath ratio? | 3 to 1 | 5 to 1 | 15 to 2 | 30 to 2
When do you start PPV? | Gasping, apneic or HR below 100 | HR below 140 | Blue hands and feet | Weak cry only
Where does the oximeter go for a preductal reading? | Right hand or wrist | Left foot | Right foot | Left hand
What starting FIO2 fits a baby of 38 weeks? | 21% | 40% | 60% | 100%
What’s the most important step in newborn resuscitation? | Effective ventilation | Epinephrine | Compressions | Suctioning`,
airwaysize: `A 6-year-old needs a cuffed tube. What size? | 5.0 mm | 3.5 mm | 4.0 mm | 6.5 mm | 6 ÷ 4 + 3.5 = 5.0.
A 4-year-old needs an uncuffed tube. What size? | 5.0 mm | 3.0 mm | 4.0 mm | 6.0 mm | 4 ÷ 4 + 4 = 5.0.
Lip depth for an adult man is about what? | 23 cm | 15 cm | 18 cm | 28 cm
A 2-kg newborn is taped at what depth? | About 8 cm | About 4 cm | About 6 cm | About 12 cm | 2 + 6 = 8.
How do you size an oral airway? | Corner of the mouth to the angle of the jaw | Tip of the nose to the earlobe | Chin to the sternum | Width of the tongue
Where should the tube tip sit in an adult? | 3 to 5 cm above the carina | At the carina | 1 cm below the carina | At the vocal cords
What confirms tube placement? | Exhaled CO2 and a chest radiograph | Tube mist only | SpO2 only | Cuff pressure`,
airwaycare: `What’s the target cuff pressure? | 20 to 30 cm H2O | 5 to 10 cm H2O | 35 to 45 cm H2O | 50 to 60 cm H2O
What suction pressure fits an adult? | −100 to −150 mm Hg | −20 to −40 mm Hg | −60 to −80 mm Hg | −200 to −250 mm Hg
What suction pressure fits a neonate? | −60 to −80 mm Hg | −10 to −20 mm Hg | −100 to −150 mm Hg | −160 to −200 mm Hg
What’s the longest one suction pass should take? | 15 seconds | 5 seconds | 30 seconds | 60 seconds
Cuff pressure is too low. What’s the risk? | Aspiration | Tracheal ischemia | Oxygen toxicity | Bradycardia
How big can the adult suction catheter be? | Half the tube’s inside diameter | One-fourth the tube’s inside diameter | The full inside diameter | Any size that fits
Cuff pressure of 40 cm H2O can do what? | Cut blood flow to the tracheal wall | Cause aspiration | Raise FIO2 | Lower compliance`,
precautions: `Tuberculosis needs which precautions? | Airborne | Contact | Droplet | Standard only
Which mask do you wear for measles? | Fit-tested N95 or higher | Surgical mask | Face shield only | No mask
Influenza needs which precautions? | Droplet | Airborne | Contact | None
What do you use on your hands after C. difficile? | Soap and water | Alcohol rub only | Hand lotion | Nothing if you wore gloves
What comes off first? | Gloves | Gown | Goggles | Respirator
What goes on last? | Gloves | Gown | Mask | Goggles
MRSA needs which precautions? | Contact | Airborne | Droplet | None`,
start: `Breathing 36 times a minute after a mass-casualty event. Which tag? | Red | Black | Green | Yellow
The patient can walk. Which tag? | Green | Black | Red | Yellow
No breathing after you open the airway. Which tag? | Black | Green | Red | Yellow
Rate 24, radial pulse present, follows commands, can’t walk. Which tag? | Yellow | Black | Green | Red
Capillary refill is 4 seconds. Which tag? | Red | Black | Green | Yellow
What does RPM stand for in START? | Respirations, perfusion, mental status | Rate, pulse, movement | Rescue, protect, move | Respirations, pulse, medication
Which version is used for children? | JumpSTART | START only | APGAR | PEWS`,
dyshb: `SpO2 reads 99% after a house fire. What do you need? | CO-oximetry | A new finger probe | A standard blood gas | Spirometry
SpO2 stays near 85% after benzocaine spray. What is it? | Methemoglobinemia | CO poisoning | Anemia | Pneumothorax
What’s the first treatment for CO poisoning? | 100% O2 | Methylene blue | Room air | Albuterol
What treats significant methemoglobinemia? | Methylene blue | Naloxone | Hyperbaric O2 | Dexamethasone
What’s the PaO2 in CO poisoning? | Usually normal | Very low | Zero | Always above 200
What’s the clue that hemoglobin is abnormal? | A gap between SpO2 and measured SaO2 | A high PaCO2 | A low temperature | A high FIO2`,
ecg: `What’s the normal PR interval? | 0.12 to 0.20 second | 0.04 to 0.08 second | 0.24 to 0.30 second | 0.36 to 0.44 second
How long is one small box at 25 mm/sec? | 0.04 second | 0.02 second | 0.10 second | 0.20 second
Irregularly irregular with no clear P waves. What is it? | Atrial fibrillation | Ventricular tachycardia | Sinus rhythm | Asystole
Which rhythm is shockable? | Ventricular fibrillation | Asystole | PEA | Sinus bradycardia
Peaked T waves suggest what? | Hyperkalemia | Hypokalemia | Hypoxemia | Fever
A normal QRS is shorter than what? | 0.12 second | 0.04 second | 0.20 second | 0.40 second
Wide QRS, regular, 170 a minute. What is it? | Ventricular tachycardia | Atrial fibrillation | Sinus tachycardia | Ventricular fibrillation`,
acls: `How fast are adult compressions? | 100 to 120 a minute | 60 to 80 a minute | 80 to 100 a minute | 140 to 160 a minute
How often do you give a breath with an advanced airway? | Every 6 seconds | Every 2 seconds | Every 3 seconds | Every 12 seconds
What’s the ratio without an advanced airway? | 30 to 2 | 3 to 1 | 5 to 1 | 15 to 1
What comes right after a shock? | CPR for 2 minutes | A pulse check for 1 minute | A second shock | Intubation
How often is epinephrine given? | Every 3 to 5 minutes | Every 1 minute | Every 10 minutes | Only once
PetCO2 stays at 8 during CPR. What does it suggest? | Poor compressions | Return of pulse | Too much ventilation support | A dead battery
PetCO2 jumps from 12 to 40 during CPR. What does it suggest? | Return of spontaneous circulation | A cuff leak | Poor compressions | Esophageal tube`,
croup: `Stridor at rest, moderate retractions, decreased air entry, no cyanosis, alert. What’s the score? | 5 | 3 | 7 | 9 | 2 + 2 + 1 = 5.
A Westley score of 5 is what? | Moderate | Mild | Severe | Impending failure
Which drug is given at every severity? | Dexamethasone | Racemic epinephrine | Albuterol | Antibiotics
What’s added for moderate or severe croup? | Nebulized racemic epinephrine | Methylene blue | Surfactant | Chest percussion
How long do you watch after racemic epinephrine? | At least 2 to 4 hours | 15 minutes | 30 minutes | 24 hours
Why do you watch the child after racemic epinephrine? | Rebound | Low blood sugar | Bleeding | Fever
Cyanosis at rest adds how many points? | 5 | 1 | 2 | 3`,
hfnc: `What flow is common to start an adult on? | 30 to 40 L/min | 2 to 4 L/min | 6 to 10 L/min | 80 to 100 L/min
How much of the nostril can the prong fill? | About half | About one-tenth | About 90% | All of it
What flow is common for bronchiolitis? | 2 L/kg/min | 0.1 L/kg/min | 6 L/kg/min | 10 L/kg/min
How is FIO2 set? | On the blender | By the prong size | By the flow alone | By the humidifier
Which one is a benefit? | Washes out upper-airway dead space | Guarantees tidal volume | Protects the airway | Replaces intubation
Rate and work of breathing keep rising on high flow. What should you do? | Move up to NIV or intubation | Wait until morning | Lower the flow | Change to a simple mask`,
niv: `PaCO2 is high on IPAP 10, EPAP 5. What do you change? | Raise IPAP | Raise EPAP | Lower IPAP | Raise FIO2
PaO2 is low and PaCO2 is fine. What helps? | Raise EPAP and keep the gap | Lower EPAP | Lower IPAP | Raise the gap only
What’s a common starting IPAP for COPD? | 10 to 12 cm H2O | 2 to 4 cm H2O | 20 to 25 cm H2O | 30 to 35 cm H2O
When do you recheck the blood gas? | 1 to 2 hours | 5 minutes | 8 hours | 24 hours
Who shouldn’t get a mask? | A patient with uncontrolled vomiting | An awake patient with COPD | A patient with pulmonary edema | A patient with high CO2
Which two problems respond best? | COPD flare and cardiogenic pulmonary edema | Facial burns and shock | Cardiac arrest and coma | Vomiting and stroke
IPAP 14, EPAP 6. What’s the pressure support? | 8 | 6 | 14 | 20 | 14 − 6 = 8.`,
cf: `Sweat chloride of 72 mmol/L means what? | Consistent with CF | CF unlikely | Intermediate | Invalid test
Sweat chloride of 40 mmol/L means what? | Intermediate, test further | Consistent with CF | CF unlikely | Normal
What comes first in inhaled therapy? | Bronchodilator | Inhaled antibiotic | Hypertonic saline | Airway clearance
What comes last? | Inhaled antibiotic or steroid | Bronchodilator | Hypertonic saline | Dornase alfa
What does hypertonic saline do? | Hydrates secretions | Opens the airways | Kills bacteria | Stops cough
Can dornase alfa be mixed with other drugs in the nebulizer? | No | Yes, with albuterol | Yes, with any drug | Only with antibiotics`,
actionplan: `Peak flow is 65% of personal best. Which zone? | Yellow | Green | Red | Blue
Peak flow is 40% of personal best. What should the patient do? | Quick-relief medicine and emergency help | Daily controller only | Wait 24 hours | Exercise lightly
The zones use a percent of what? | Personal best | Predicted normal | The last reading | The average for age
When is personal best measured? | When the patient is well | During an attack | Only at night | After a cough
Peak flow is 90% of personal best. Which zone? | Green | Yellow | Red | Black
What do you add in the yellow zone? | Quick-relief medicine | Nothing | An antibiotic | Oxygen at 15 L/min`,
gaslaws: `A cylinder left in the sun builds pressure. Which law? | Gay-Lussac | Boyle | Dalton | Henry
The chest expands, pressure falls and air flows in. Which law? | Boyle | Charles | Graham | Laplace
Hyperbaric O2 raises dissolved O2. Which law? | Henry | Boyle | Charles | Poiseuille
An airway’s radius is cut in half. What happens to resistance? | Goes up 16 times | Goes up 2 times | Goes up 4 times | Stays the same | 2 × 2 × 2 × 2 = 16.
Surfactant keeps small alveoli open. Which law? | Laplace | Dalton | Graham | Charles
What’s the inspired PO2 of room air at sea level (760 mm Hg)? | About 150 mm Hg | About 100 mm Hg | About 40 mm Hg | About 713 mm Hg | 0.21 × (760 − 47) = about 150.
CO2 crosses the lung membrane how much faster than O2? | About 20 times | About 2 times | About 5 times | About 100 times`,
ventmodes: `You set the volume and the pressure changes. Which mode? | Assist-control, volume | Assist-control, pressure | Pressure support | CPAP
In pressure control, the lungs get stiffer. What falls? | Tidal volume | Set pressure | Set rate | FIO2
What starts every pressure-support breath? | The patient | A timer | The set volume | The alarm
What ends a pressure-support breath? | A fall in flow | The set volume | The set time | The next breath
Assist-control rate 14, total rate 24. How many breaths are full size? | 24 | 10 | 12 | 14
Which mode gives no breath to an apneic patient? | Pressure support | Assist-control, volume | Assist-control, pressure | SIMV
What does CPAP mostly improve? | Oxygenation | PaCO2 | Rate | Minute volume`,
cao2: `What carries about 98% of the O2 in blood? | Hemoglobin | Plasma | Platelets | White cells
Hb 10, SaO2 98%, PaO2 100. What’s the CaO2? | 13.4 mL/dL | 9.8 mL/dL | 16.8 mL/dL | 20.1 mL/dL | 1.34 × 10 × 0.98 + 0.003 × 100 = 13.4.
Which change adds the most O2 content? | Hb from 7 to 10 | PaO2 from 100 to 400 | SaO2 from 97% to 99% | FIO2 from 0.40 to 0.50 at SaO2 99% | 3 × 1.34 = about 4. 300 × 0.003 = only 0.9.
Hb is 6 and SpO2 is 99%. What’s the problem? | Low O2 content | Low PaO2 | High PaCO2 | No problem
What multiplies PaO2 in the formula? | 0.003 | 0.03 | 0.3 | 1.34
What multiplies hemoglobin in the formula? | 1.34 | 0.003 | 0.8 | 2.3
Which test measures CO on hemoglobin? | CO-oximetry | Finger pulse oximetry | PaO2 | Peak flow`,
aa: `Room air at sea level, PaCO2 40. What’s the PAO2? | 100 | 60 | 150 | 190 | 0.21 × 713 − 40 ÷ 0.8 = about 100.
PAO2 is 100 and PaO2 is 55. What’s the gradient? | 45 | 35 | 55 | 155 | 100 − 55 = 45.
What gradient is about normal at age 40? | 14 | 4 | 28 | 40 | 40 ÷ 4 + 4 = 14.
Low PaO2 with a normal gradient. Which cause fits? | Hypoventilation | Pneumonia | Pulmonary embolism | ARDS
Low PaO2 with a wide gradient. Which cause fits? | V/Q mismatch | Opioid overdose | High altitude | Weak breathing muscles
PaO2 stays at 58 on 100% O2. What is it? | Shunt | Hypoventilation | High altitude | Anemia
What does the capital A stand for? | Alveolar | Arterial | Average | Atmospheric
FIO2 is 0.40, PaCO2 is 40, sea level. What’s the PAO2? | 235 | 100 | 185 | 285 | 0.40 × 713 − 40 ÷ 0.8 = about 235.`,
cpr: `How fast should you compress an adult, child or infant? | 100 to 120 a minute | 60 to 80 a minute | 80 to 100 a minute | 140 to 160 a minute
How deep are adult compressions? | At least 2 inches, not over 2.4 | About 1 inch | About 1.5 inches | At least 3 inches
Two rescuers, an 8-month-old, no pulse. What ratio? | 15 to 2 | 30 to 2 | 3 to 1 | 5 to 1
Two rescuers, a 50-year-old, no pulse. What ratio? | 30 to 2 | 15 to 2 | 3 to 1 | 15 to 1
What’s the ratio for a newborn at birth? | 3 to 1 | 30 to 2 | 15 to 2 | 5 to 1
Which hand position is no longer recommended for an infant? | 2 fingers on the breastbone | 2 thumbs, hands around the chest | Heel of 1 hand | None, all are fine | Changed in October 2025. Two fingers don’t press deep enough.
An adult has a pulse but isn’t breathing. How often do you give a breath? | Every 6 seconds | Every 2 seconds | Every 10 seconds | Every 15 seconds
A child has a pulse of 90 but isn’t breathing. How often do you give a breath? | Every 2 to 3 seconds | Every 6 seconds | Every 8 seconds | Every 10 seconds
An awake adult is choking and can’t speak. What comes first? | 5 back blows | 5 abdominal thrusts | A finger sweep | 2 breaths | Then 5 abdominal thrusts. Keep switching.
A 6-month-old is choking and can’t cry. What do you do? | 5 back blows, then 5 chest thrusts | 5 abdominal thrusts | A blind finger sweep | 5 back blows, then 5 abdominal thrusts | Abdominal thrusts can injure an infant.
How long can a pulse check take? | 10 seconds at most | 20 seconds | 30 seconds | 1 minute
An infant’s pulse is 50 with poor perfusion, even with good breaths. What now? | Start CPR | Keep giving breaths only | Recheck in 5 minutes | Give abdominal thrusts`,
// ===== Sleep =====
staging: `Slow waves fill 30% of the epoch. Which stage? | N3 | N1 | N2 | R
Low chin tone, rapid eye movements, low-amplitude mixed EEG. Which stage? | R | W | N1 | N3
A K-complex without an arousal in the first half of the epoch. Which stage? | N2 | N1 | N3 | W
How long is one epoch? | 30 seconds | 10 seconds | 15 seconds | 60 seconds
How much slow-wave activity makes N3? | More than 20% of the epoch | More than 5% of the epoch | More than 50% of the epoch | All of the epoch
What wave supports stage R? | Sawtooth waves | Spindles | K-complexes | Alpha
What’s the lowest amplitude counted as slow-wave activity? | 75 µV | 25 µV | 50 µV | 150 µV`,
arousal: `What’s the shortest arousal? | 3 seconds | 1 second | 5 seconds | 10 seconds
How much stable sleep must come before it? | 10 seconds | 3 seconds | 5 seconds | 30 seconds
What extra finding does stage R need? | Chin EMG up for at least 1 second | A spindle | A leg movement | A drop in SpO2
Which EEG change doesn’t count? | Spindles | Alpha | Theta | Faster than 16 Hz
Which stages can have an arousal? | N1, N2, N3 and R | Only N1 | Only R | Only N3
A 2-second shift to alpha in N2 is what? | Not an arousal | An arousal | Stage W | Stage R`,
resp_adult: `Flow drops 90% for 12 seconds with effort throughout. What is it? | Obstructive apnea | Central apnea | Mixed apnea | Hypopnea
Which sensor scores apneas? | Oronasal thermal sensor | Nasal pressure | Oximeter | Microphone
Effort is absent, then returns late in the event. What is it? | Mixed apnea | Central apnea | Obstructive apnea | RERA
What must end a RERA? | An arousal | A 4% desaturation | Wake for 30 seconds | A leg movement
What’s the shortest adult apnea? | 10 seconds | 3 seconds | 5 seconds | 20 seconds
What’s the shortest cycle for Cheyne-Stokes breathing? | 40 seconds | 10 seconds | 20 seconds | 90 seconds
PCO2 above what for 10 minutes scores hypoventilation? | 55 mm Hg | 35 mm Hg | 40 mm Hg | 45 mm Hg`,
hypopnea: `Flow drops 35% for 12 seconds with a 3% desaturation. Which rule scores it? | AASM recommended (1A) | Medicare rule (1B) | Both rules | Neither rule
How much must flow drop in both rules? | 30% or more | 10% or more | 50% or more | 90% or more
What does Medicare require? | 4% desaturation | 3% desaturation | An arousal | No desaturation
Flow drops 40% for 15 seconds with an arousal and no desaturation. Which rule scores it? | AASM recommended (1A) | Medicare rule (1B) | Both rules | Neither rule
How long must a hypopnea last in an adult? | 10 seconds | 3 seconds | 5 seconds | 20 seconds
Which sign makes a hypopnea obstructive? | Snoring | A leg movement | A spindle | Normal flow shape
What should the report state? | Which hypopnea rule was used | The tech’s name only | The mask color | The room temperature`,
peds_resp: `An obstructive apnea in a child lasts at least how long? | 2 breaths | 1 breath | 10 seconds | 20 seconds
A central apnea with no arousal or desaturation must last how long? | 20 seconds | 5 seconds | 10 seconds | 15 seconds
PCO2 above what, for over 25% of sleep, scores hypoventilation? | 50 mm Hg | 40 mm Hg | 45 mm Hg | 55 mm Hg
Adult rules are allowed from what age? | 13 | 6 | 10 | 16
How many central pauses make periodic breathing? | 3 or more | 1 or more | 2 or more | 10 or more
A child’s hypopnea needs what desaturation, if there’s no arousal? | 3% | 1% | 2% | 10%`,
plm: `How many movements make a series? | 4 or more | 2 or more | 3 or more | 10 or more
How long can one movement last? | 0.5 to 10 seconds | 0.1 to 0.3 second | 5 to 90 seconds | 15 to 30 seconds
How far apart are movements in a series? | 5 to 90 seconds | 0.5 to 2 seconds | 1 to 4 seconds | 2 to 5 minutes
Which muscle is recorded? | Anterior tibialis | Chin | Masseter | Diaphragm
What’s the least EMG rise? | 8 µV above resting | 2 µV above resting | 20 µV above resting | 75 µV above resting
Two legs move 3 seconds apart. How many movements? | One | Two | Three | None
There are 90 PLMS in 360 minutes of sleep. What’s the index? | 15 | 4 | 25 | 90 | 90 × 60 ÷ 360 = 15.`,
cardiac: `Sinus rate in sleep above what is tachycardia? | 90 | 80 | 110 | 120
Sinus rate below what is bradycardia? | 40 | 30 | 50 | 60
A pause longer than what is asystole? | 3 seconds | 1 second | 2 seconds | 10 seconds
Four beats at 130 with a QRS of 140 ms. What is it? | Wide complex tachycardia | Narrow complex tachycardia | Sinus bradycardia | Asystole
How long must a sustained rate last? | More than 30 seconds | More than 3 seconds | More than 10 seconds | More than 5 minutes
Irregularly irregular with no steady P waves. What is it? | Atrial fibrillation | Sinus tachycardia | Asystole | Wide complex tachycardia`,
stats: `TST is 360 minutes and TRT is 480. What’s the sleep efficiency? | 75% | 60% | 80% | 133% | 360 ÷ 480 × 100 = 75.
40 apneas and 80 hypopneas in 6 hours of sleep. What’s the AHI? | 20 | 7 | 13 | 120 | 120 ÷ 6 = 20.
What does RDI add to AHI? | RERAs | Leg movements | Snores | Arousals
TRT 480, sleep latency 20, TST 400. What’s WASO? | 60 minutes | 20 minutes | 80 minutes | 100 minutes | 480 − 20 − 400 = 60.
R latency starts at what point? | Sleep onset | Lights out | Lights on | First spindle
REI divides events by what? | Monitoring time | Sleep time | Time in R | Time supine
How many epochs are in 1 minute? | 2 | 1 | 4 | 60`,
latency: `Sleep latency runs from lights out to what? | First epoch of any sleep | First epoch of N2 | First epoch of R | First spindle
No sleep on an MSLT nap. What latency do you record? | 20 minutes | 0 minutes | 15 minutes | 40 minutes
No sleep on an MWT trial. What latency do you record? | 40 minutes | 0 minutes | 15 minutes | 20 minutes
A SOREMP is R within how long of sleep onset? | 15 minutes | 5 minutes | 30 minutes | 60 minutes
Lights out 10:00, sleep onset 10:20, first R 11:50. What’s the R latency? | 90 minutes | 20 minutes | 70 minutes | 110 minutes | It starts at sleep onset, so 110 − 20 = 90.
What mean MSLT latency is abnormal? | 8 minutes or less | 12 minutes or less | 15 minutes or less | 20 minutes or less`,
tech: `What filters fit EEG? | 0.3 and 35 Hz | 0.1 and 15 Hz | 10 and 100 Hz | 0.3 and 100 Hz
What filters fit chin EMG? | 10 and 100 Hz | 0.1 and 15 Hz | 0.3 and 35 Hz | 0.3 and 70 Hz
What’s the highest impedance for EEG? | 5 kΩ | 1 kΩ | 10 kΩ | 50 kΩ
What filters fit effort belts? | 0.1 and 15 Hz | 0.3 and 35 Hz | 10 and 100 Hz | 5 and 50 Hz
What filters fit ECG? | 0.3 and 100 Hz | 0.1 and 15 Hz | 0.3 and 35 Hz | 10 and 100 Hz
What do you repeat at the end of the study? | Impedance checks and calibrations | The questionnaire | The head measurement | The mask fitting
What impedance is acceptable for leg EMG? | Up to 10 kΩ | Up to 2 kΩ | Up to 25 kΩ | Up to 50 kΩ`,
titration: `What pressure does CPAP start at? | 4 cm H2O | 1 cm H2O | 8 cm H2O | 10 cm H2O
How many obstructive apneas prompt an increase at age 12 and up? | 2 | 1 | 3 | 5
How many hypopneas prompt an increase at age 12 and up? | 3 | 1 | 2 | 5
How long do you wait between increases? | At least 5 minutes | 1 minute | 2 minutes | 30 minutes
What’s the maximum CPAP at age 12 and up? | 20 cm H2O | 10 cm H2O | 15 cm H2O | 30 cm H2O
Events persist at 15 cm H2O. What do you consider? | Bilevel | Lower CPAP | Stopping the study | O2 first
How many RERAs prompt an increase at age 12 and up? | 5 | 1 | 2 | 3`,
cms: `AHI is 9. What else does Medicare need to cover PAP? | Symptoms or a listed condition | Nothing else | An AHI of 30 | A second study
AHI of what qualifies by itself? | 15 or more | 5 or more | 8 or more | 10 or more
Which hypopnea rule does Medicare use? | 4% desaturation | 3% desaturation | Arousal only | No desaturation
What counts as adherence? | 4 hours on 70% of nights in 30 days | 2 hours on every night | 6 hours on 50% of nights | 8 hours on 70% of nights
When is the re-evaluation visit? | Day 31 to 91 | Day 1 to 7 | Day 8 to 30 | Day 120 to 180
Adherence must be met within how long? | The first 3 months | The first week | The first year | 2 years`,
ess: `How many situations are on the scale? | 8 | 5 | 10 | 12
What’s the highest possible score? | 24 | 10 | 16 | 30
A score of 12 means what? | Mild excessive sleepiness | Normal | Moderate excessive sleepiness | Severe excessive sleepiness
A score of 18 means what? | Severe excessive sleepiness | Normal | Mild excessive sleepiness | Moderate excessive sleepiness
What does a rating of 3 mean? | High chance of dozing | Would never doze | Slight chance of dozing | Asleep now
What does the scale measure? | Sleepiness only | Sleep apnea | Oxygen level | Depression`,
stopbang: `What does the N stand for? | Neck over 40 cm | Nasal blockage | Night sweats | Napping
What does the B stand for? | BMI over 35 | Blood pressure | Bruxism | Bedtime
What age scores a point? | Over 50 | Over 30 | Over 40 | Over 65
A score of 6 means what? | High risk | Low risk | Intermediate risk | No risk
A score of 3 means what? | Intermediate risk | High risk | Low risk | Confirmed OSA
What does the O stand for? | Observed stopped breathing | Obesity | Oxygen | Older age
Treated high blood pressure scores what? | 1 point | 0 points | Half a point | 2 points`,
circadian: `A teen falls asleep at 3 a.m. and wakes at noon. Which disorder? | Delayed phase | Advanced phase | Irregular rhythm | Non-24-hour
Sleepy at 7 p.m. and awake at 3 a.m. Which disorder? | Advanced phase | Delayed phase | Irregular rhythm | Shift work
Sleep time drifts later every day. Which disorder? | Non-24-hour | Advanced phase | Irregular rhythm | Shift work
Several short sleep bouts across 24 hours. Which disorder? | Irregular rhythm | Advanced phase | Delayed phase | Non-24-hour
How is the pattern usually documented? | Actigraphy and a sleep diary | One PSG | An ESS score | A blood test
How long should you record it? | 1 to 2 weeks | 1 night | 2 nights | 3 months`,
mslt: `How many naps are in an MSLT? | 5 | 2 | 3 | 8
How many trials are in an MWT? | 4 | 2 | 5 | 6
Which results fit narcolepsy? | 8 minutes or less with 2 SOREMPs | 15 minutes with 1 SOREMP | 20 minutes with 2 SOREMPs | 12 minutes with none
What’s the patient told on an MWT? | Try to stay awake | Try to fall asleep | Read a book | Walk around
How much sleep is needed the night before an MSLT? | At least 6 hours | At least 2 hours | At least 3 hours | At least 10 hours
How far apart are the naps? | 2 hours | 30 minutes | 1 hour | 4 hours
How long does the nap run after sleep onset? | 15 minutes | 3 minutes | 5 minutes | 40 minutes`,
electrodes: `Which EEG set is recommended? | F4-M1, C4-M1, O2-M1 | F3-F4, C3-C4, O1-O2 | T3-M1, T4-M2, T5-M1 | Fz-Cz, Cz-Pz, Pz-Oz
Where does E1 go? | 1 cm below the left outer canthus | 1 cm above the left outer canthus | 1 cm below the right outer canthus | On the nose
Odd numbers sit on which side? | Left | Right | Midline | Either side
Where is Cz? | 50% of both head measurements | 10% above the nasion | 10% above the inion | Behind the ear
Which leg muscle is used? | Anterior tibialis | Calf | Thigh | Foot
Which sensor is for hypopneas? | Nasal pressure transducer | Thermal sensor | Microphone | Oximeter
How far apart are the leg electrodes? | 2 to 3 cm | 0.5 cm | 5 to 8 cm | 10 cm`,
infant: `Which stages are used near term? | W, N, R and T | W, N1, N2, N3 and R | Only W and R | N1 and N2 only
What does T stand for? | Transitional | Theta | Tonic | Total
When do spindles appear? | 2 to 3 months post-term | At birth | 6 to 9 months post-term | At 2 years
When do K-complexes appear? | 4 to 6 months post-term | At birth | 1 month post-term | At 3 years
What’s the posterior rhythm at age 3? | About 8 Hz | About 2 Hz | About 4 Hz | About 12 Hz
Compared with adults, infants have how much R sleep? | A larger share | A smaller share | The same share | None`,
o2titr: `When is O2 added during a titration? | After obstructive events are controlled | Before CPAP starts | At the first apnea | When snoring starts
What flow do you start with? | 1 L/min | 2 L/min | 4 L/min | 6 L/min
How often do you raise it? | Every 15 minutes | Every 1 minute | Every 5 minutes | Every hour
What’s the target SpO2? | 88% to 94% | 80% to 85% | 95% to 98% | 99% to 100%
Pressure goes up and O2 flow stays the same. What happens to FIO2? | It falls | It rises | It stays the same | It doubles
SpO2 at or below what for 5 minutes calls for O2? | 88% | 80% | 92% | 95%`,
papmodes: `What’s first-line for OSA? | CPAP | ASV | Bilevel ST | O2 alone
Which mode adds a backup rate? | Bilevel ST | CPAP | APAP | Bilevel S
Who should avoid ASV? | Heart failure with LVEF 45% or less | Mild OSA | High blood pressure | Snoring
Who shouldn’t use APAP? | A patient with hypoventilation | An adult with simple OSA | A snorer | A frequent traveler
What does bilevel start at? | 8/4 | 4/4 | 12/10 | 20/10
What’s the smallest IPAP and EPAP difference? | 4 cm H2O | 1 cm H2O | 2 cm H2O | 10 cm H2O
What’s the maximum IPAP at age 12 and up? | 30 cm H2O | 15 cm H2O | 20 cm H2O | 25 cm H2O`,
download: `What residual AHI is the goal? | Below 5 | Below 15 | Below 20 | Below 30
The 95th percentile pressure helps you choose what? | A fixed CPAP setting | The mask size | The humidity | The ramp time
Central events keep rising on CPAP. What could it be? | Treatment-emergent central apnea | A mask leak only | Good control | Insomnia
APAP sits at its maximum most of the night. What does it suggest? | Range too low or a leak | Perfect settings | Pressure too high | No sleep apnea
Good numbers but still sleepy. What next? | Follow up | Nothing | Stop PAP | Raise the pressure blindly
What does a high leak do? | Lowers effectiveness and comfort | Improves the AHI | Raises pressure safely | Nothing`,
alt_tx: `Who fits an oral appliance? | Adult with OSA who can’t tolerate PAP | Patient with central apnea | Patient with few teeth | Patient with severe TMJ pain
What’s first-line for most children with OSA and big tonsils? | Tonsillectomy and adenoidectomy | An oral appliance | Nerve stimulation | Bilevel
Positional OSA means the supine AHI is what? | At least twice the nonsupine AHI | The same as nonsupine | Half the nonsupine AHI | Below 5
Which finding rules out hypoglossal nerve stimulation? | Complete concentric collapse | Loud snoring | PAP failure | AHI of 30
Who fits the oral appliance? | A qualified dentist | The sleep tech | The patient | The DME driver
What confirms an oral appliance works? | Follow-up sleep testing | Less snoring by report only | A dental x-ray | A new ESS only`,
hsat: `Who’s a good candidate for home testing? | Uncomplicated adult, likely moderate to severe OSA | Child with snoring | Patient on daily opioids | Patient with neuromuscular weakness
A symptomatic patient has a negative home test. What next? | In-lab PSG | No more testing | Start ASV | Repeat in 5 years
What index does a home test report? | REI | AHI by sleep time | PLMS index | Arousal index
Why does a home test underestimate? | It divides by monitoring time | It counts too many events | It uses EEG | It records too much sleep
Which hypopneas can’t be scored without EEG? | Those with only an arousal | Those with a 4% drop | Those with a 3% drop | Those with snoring
Which one isn’t suitable for home testing? | Suspected central apnea | Simple snoring with sleepiness | High neck size | Witnessed apneas in a healthy adult`,
artifacts: `A thick, fuzzy, even band covers one channel. What is it? | 60 Hz interference | Sweat | ECG artifact | Electrode pop
What’s the first fix for 60 Hz? | Check and re-prep the electrodes | Turn on the notch filter | Cool the room | Wake the patient
Slow, drifting waves in several channels. What is it? | Sweat artifact | 60 Hz | Electrode pop | Muscle artifact
How do you fix sweat artifact? | Cool the room | Raise the high filter | Move the belts | Turn off the lights
Sharp spikes line up with the QRS. What helps? | Re-reference the channel | Cool the room | Replace the belts | Lower the bed
One channel shows sudden, huge deflections. What is it? | Electrode pop | Sweat artifact | Respiratory artifact | 60 Hz
Fast activity in the EEG when the jaw is clenched. What is it? | Muscle artifact | Sweat artifact | ECG artifact | Electrode pop`,
// ===== CNA =====
vitals: `What’s the usual adult pulse? | 60 to 100 | 20 to 40 | 40 to 60 | 100 to 140
What’s the usual adult respiratory rate? | 12 to 20 | 4 to 8 | 8 to 10 | 24 to 30
Why don’t you tell the resident you’re counting breaths? | They may change their breathing | It’s against the law | It hurts | It takes longer
The resident just drank coffee. How long do you wait for an oral temperature? | At least 15 minutes | No wait | 2 minutes | 1 hour
Which arm do you avoid for blood pressure? | The arm with an IV | The right arm | The stronger arm | The arm with a watch
What’s the first sound you hear? | Systolic | Diastolic | Pulse pressure | Respiration
How long do you count the pulse? | 1 full minute | 5 seconds | 10 seconds | 15 seconds`,
io: `How many mL is 1 ounce? | 30 | 8 | 15 | 60
The resident drinks 4 oz of juice. How many mL? | 120 | 40 | 60 | 240 | 4 × 30 = 120.
Which one counts as intake? | Ice cream | Mashed potatoes | Applesauce | Oatmeal
How many mL is an 8 oz carton? | 240 | 80 | 120 | 480 | 8 × 30 = 240.
How do you read the graduate? | Flat surface, eye level | Held up to the light | From above | On the bed
Which one is output? | Vomit | Broth | Gelatin | Ice chips
A resident drinks 6 oz of milk and 4 oz of water. How many mL? | 300 | 100 | 180 | 400 | 10 oz × 30 = 300.`,
positions: `How often do you change a resident’s position? | At least every 2 hours | Every 4 hours | Every 8 hours | Once a shift
Which position is used for an enema? | Sims’ | Prone | Supine | High Fowler’s
Which position is flat on the back? | Supine | Prone | Lateral | Sims’
A resident has trouble swallowing. Which position for meals? | High Fowler’s | Supine | Prone | Sims’
Which position is on the stomach? | Prone | Lateral | Supine | Fowler’s
Which position fits a tube feeding? | Semi-Fowler’s | Supine | Prone | Sims’
Which areas do you protect when the resident is supine? | Heels and sacrum | Knees and ears | Hips and ankles | Chest and knees`,
isolation: `Which precautions does tuberculosis need? | Airborne | Contact | Droplet | Standard only
What do you wear for contact precautions? | Gown and gloves | N95 only | Goggles only | Nothing extra
What kills C. diff spores on your hands? | Soap and water wash them off | Alcohol rub kills them | Lotion | Gloves alone
Which precautions does influenza need? | Droplet | Airborne | Contact | None
How is the door kept for airborne precautions? | Closed | Open | Half open | It doesn’t matter
Who gets standard precautions? | Every resident | Only sick residents | Only new residents | Only residents with wounds`,
ppe: `What goes on right after hand hygiene? | Gown | Gloves | Mask | Goggles
What goes on last? | Gloves | Gown | Mask | Face shield
What comes off first? | Gloves | Mask | Gown | Goggles
Which part of the gown do you touch when removing it? | The inside | The front | The sleeves outside | The hem outside
Where do the gloves sit? | Over the gown cuffs | Under the gown cuffs | Over the elbows | Under the watch
What’s the last step after taking it all off? | Hand hygiene | A new pair of gloves | Charting | Opening the door`,
fire: `You find a fire in a resident’s room. What’s first? | Rescue the resident | Pull the alarm | Close the doors | Fight the fire
What does the C in RACE mean? | Contain | Call | Cool | Clear
Where do you aim the extinguisher? | At the base of the fire | At the top of the flames | At the ceiling | At the smoke
What’s the first step of PASS? | Pull the pin | Point the hose | Push the door | Press the alarm
When may you try to put out a fire? | Only if it’s small and safe | Always | Never report it first | When it reaches the ceiling
What makes a fire burn faster? | Oxygen | Closed doors | Water | A wet blanket`,
pressure: `Intact skin stays red when you press it. Which stage? | 1 | 2 | 3 | 4
Bone is showing. Which stage? | 4 | 1 | 2 | 3
A shallow open area or blister is which stage? | 2 | 1 | 3 | 4
Who stages the wound? | The nurse | The nurse aide | The resident | The family
How do you protect the heels? | Float them with a pillow under the calves | Rub them hard | Put them flat on the bed | Wrap them tight
Skin is red over the hip. What don’t you do? | Massage it | Report it | Turn the resident | Keep it dry
The resident lies on the side. Which area is at risk? | Hip | Sacrum | Back of the head | Buttocks`,
rom: `Moving the arm away from the body is what? | Abduction | Adduction | Flexion | Rotation
Moving the leg toward the middle is what? | Adduction | Abduction | Extension | Rotation
Bending a joint is what? | Flexion | Extension | Rotation | Abduction
Bending the foot up toward the shin is what? | Dorsiflexion | Plantar flexion | Adduction | Extension
The aide moves the joint for the resident. What’s that called? | Passive ROM | Active ROM | Resistance | Massage
The resident has pain during ROM. What do you do? | Stop | Push further | Go faster | Finish the set
What does ROM help prevent? | Contractures | Fever | Infection | Low blood sugar`,
diets: `What does NPO mean? | Nothing by mouth | No protein or oil | Normal portions only | Nutrition per order
Which one is a clear liquid? | Broth | Milk | Cream soup | Pudding
Which diet includes milk and ice cream? | Full liquid | Clear liquid | NPO | None of these
Food blended smooth is which diet? | Pureed | Mechanical soft | Clear liquid | Regular
How long should a resident with swallowing problems sit up after a meal? | At least 30 minutes | 2 minutes | 5 minutes | 10 minutes
The resident coughs during a meal. What do you do? | Report it | Keep feeding | Offer thin water | Lay the resident down
What do you check before serving? | The diet order | The weather | The room number only | The menu price`,
transfers: `Which side does the wheelchair go on? | The strong side | The weak side | Behind the bed | Either side
Which side do you walk on? | The weak side, slightly behind | The strong side, in front | Directly in front | Far behind
The resident starts to fall. What do you do? | Ease them to the floor | Hold them up | Let go and call | Pull them by the arm
What do you lock before a transfer? | Bed and wheelchair brakes | The door | The side table | The window
Where does the transfer belt go? | Over clothing | On bare skin | Around the chest | Around the neck
What should be on the resident’s feet? | Nonskid footwear | Socks only | Nothing | Slippers without backs`,
documentation: `How do you write 3:30 p.m.? | 1530 | 0330 | 1330 | 1730 | 3 + 12 = 15.
When do you chart care? | After it’s given | Before it’s given | At the end of the week | When you have time
You make an error on a paper chart. What do you do? | One line through it, initial and date | Erase it | Use correction fluid | Scribble over it
Which one belongs in the chart? | “Resident said, my hip hurts” | “Resident was rude” | “Resident is lazy” | “Resident has pneumonia, I think”
What’s 0000? | Midnight | Noon | 1 a.m. | 10 p.m.
How do you write 8:15 a.m.? | 0815 | 1815 | 2015 | 8015
What do you add to the hour after noon? | 12 | 6 | 10 | 24`,
abuse: `You see bruises and hear threats. What do you do first? | Protect the resident, then report | Ask the abuser | Wait and watch | Tell a friend
Leaving a resident in wet clothes on purpose is what? | Neglect | Financial abuse | Physical abuse | A resident right
Taking money from a resident is what? | Financial abuse | Neglect | Verbal abuse | Seclusion
Are nurse assistants mandated reporters in California? | Yes | No | Only nurses are | Only doctors are
Locking a resident in a room alone is what? | Involuntary seclusion | Neglect only | A safety step | Privacy
Yelling and insults are what? | Verbal or psychological abuse | Physical abuse | Neglect | Normal correction`,
rights: `The resident refuses a bath. What do you do? | Respect it, offer later, tell the nurse | Do it anyway | Skip telling anyone | Call the family first
What do you do before you enter a room? | Knock | Open the door quickly | Call security | Nothing
How is mail delivered? | Unopened | Opened by staff | Read aloud first | Once a month
When may restraints be used? | Only with an order, as a last resort | When staff are busy | At night | When the family asks
Who can help with a complaint? | The long-term care ombudsman | The delivery driver | The barber | No one
Who chooses the resident’s clothes? | The resident | The aide | The laundry | The cook`,
  };
  const parse = (s) => s.split("\n").map((l) => { const p = l.split(" | ").map((x) => x.trim()); return { q: p[0], a: p[1], x: p.slice(2, 5), why: p[5] || "" }; });
  window.OB_GUIDE_Q = Object.fromEntries(Object.entries(Q).map(([k, s]) => [k, parse(s)]));
})();

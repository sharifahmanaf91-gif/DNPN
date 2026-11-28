// MEQ pengiraan dehidrasi & cecair (Unit 5 & Unit 8)
// Formula yang digunakan:
//   % dehidrasi (berat)  = (berat sebelum sakit − berat sekarang) ÷ berat sebelum sakit × 100
//   Defisit cecair (ml)   = % dehidrasi × berat (kg) × 10
//   Maintenance (Holliday–Segar, sehari): 100 ml/kg (10 kg pertama) + 50 ml/kg (10 kg kedua) + 20 ml/kg (selebihnya)
//   WHO Plan B: ORS 75 ml/kg dalam 4 jam
//   WHO Plan C (≥ 12 bulan): 30 ml/kg dalam 30 minit, kemudian 70 ml/kg dalam 2½ jam
//   Kadar titisan (titis/min) = isipadu (ml) × faktor titisan ÷ masa (minit)
window.QUESTIONS.push(
  { id: "u5-e01", topic: "u5t2", type: "meq",
    scenario: "Master Z, 3 years old, weighing 14 kg, is admitted with vomiting and diarrhoea for 2 days. He cannot tolerate oral fluids. The doctor assesses him as 5% dehydrated without shock and orders IV fluids to replace the deficit plus maintenance over 24 hours.",
    parts: [
      { q: "a) Calculate Master Z's fluid deficit. Show your working.", marks: 2,
        points: ["Deficit = % dehydration × weight × 10 = 5 × 14 × 10", "= 700 ml"] },
      { q: "b) Calculate his daily maintenance fluid using the Holliday–Segar formula.", marks: 2,
        points: ["First 10 kg × 100 ml = 1000 ml; next 4 kg × 50 ml = 200 ml", "Maintenance = 1200 ml/24 hours"] },
      { q: "c) Calculate the total fluid for 24 hours and the infusion rate in ml/hour.", marks: 2,
        points: ["Total = 700 + 1200 = 1900 ml in 24 hours", "Rate = 1900 ÷ 24 = 79.2 ≈ 79 ml/hour (via infusion pump)"] },
      { q: "d) State FOUR (4) nursing assessments to monitor Master Z's response to fluid therapy.", marks: 4,
        points: ["Strict intake and output chart, including number and volume of stools/vomitus", "Urine output (aim ≥ 1 ml/kg/hour) – weigh nappies if needed", "Vital signs: heart rate, BP, capillary refill time, temperature", "Signs of dehydration: sunken eyes, dry mucosa, skin turgor, level of consciousness", "Daily weight at the same time with the same scale", "Serum electrolytes / blood glucose as ordered", "IV site for swelling, redness, extravasation; check pump rate hourly"] },
    ] },

  { id: "u5-e02", topic: "u5t2", type: "meq",
    scenario: "Miss N, 6 years old, weighing 20 kg, is admitted with acute gastroenteritis. She is assessed as 7% dehydrated. The doctor orders IV fluid to replace deficit plus maintenance over 24 hours. Only a standard (macro) giving set with a drop factor of 20 drops/ml is available.",
    parts: [
      { q: "a) Calculate the fluid deficit.", marks: 1,
        points: ["7 × 20 × 10 = 1400 ml"] },
      { q: "b) Calculate the maintenance fluid for 24 hours.", marks: 2,
        points: ["1000 ml (first 10 kg) + 500 ml (next 10 kg × 50 ml)", "= 1500 ml/24 hours"] },
      { q: "c) Calculate the total fluid, the rate in ml/hour and the drip rate in drops/minute.", marks: 3,
        points: ["Total = 1400 + 1500 = 2900 ml", "Rate = 2900 ÷ 24 = 120.8 ≈ 121 ml/hour", "Drip rate = (121 × 20) ÷ 60 = 40.3 ≈ 40 drops/minute"] },
      { q: "d) Explain TWO (2) reasons why an infusion pump is preferred over a gravity drip in children.", marks: 2,
        points: ["More accurate rate – children have small circulating volume", "Prevents accidental fluid overload / runaway infusion", "Alarms detect occlusion or air in line", "Gravity drip rate changes with position and movement of the child"] },
    ] },

  { id: "u8t4-e02", topic: "u8t4", type: "meq",
    scenario: "Baby A, 8 months old, is brought to the clinic with watery diarrhoea for 3 days. Her weight in the clinic book 1 week ago was 8.0 kg. Today she weighs 7.6 kg. She is restless, has sunken eyes and drinks eagerly. Skin pinch goes back slowly.",
    parts: [
      { q: "a) Calculate Baby A's percentage of weight loss. Show your working.", marks: 2,
        points: ["(8.0 − 7.6) ÷ 8.0 × 100", "= 5% weight loss"] },
      { q: "b) Classify her dehydration according to WHO.", marks: 1,
        points: ["Some dehydration (Plan B)"] },
      { q: "c) Calculate the amount of ORS to be given in 4 hours (Plan B) and the approximate amount per hour.", marks: 3,
        points: ["75 ml × 7.6 kg", "= 570 ml in 4 hours", "≈ 142 ml per hour (give small, frequent sips)"] },
      { q: "d) State FOUR (4) instructions to teach the mother when giving ORS.", marks: 4,
        points: ["Prepare ORS with the correct amount of clean/boiled cooled water as on the packet", "Give slowly by spoon or cup, small frequent amounts", "If the baby vomits, wait 10 minutes, then continue more slowly", "Continue breastfeeding", "Discard prepared ORS after 24 hours", "Give extra ORS after each loose stool (about 50–100 ml for a child under 2 years)", "Return immediately if baby cannot drink, becomes lethargic, has blood in stool or fever"] },
    ] },

  { id: "u8t4-e03", topic: "u8t4", type: "meq",
    scenario: "Master Z, 2 years old, weighing 12 kg, has severe diarrhoea. He is lethargic, unable to drink, eyes are very sunken and skin pinch goes back very slowly. The doctor orders WHO Plan C using Ringer's lactate.",
    parts: [
      { q: "a) Calculate the volume to be given in the first 30 minutes.", marks: 2,
        points: ["30 ml/kg × 12 kg", "= 360 ml in 30 minutes"] },
      { q: "b) Calculate the volume for the next 2½ hours and the rate in ml/hour.", marks: 3,
        points: ["70 ml/kg × 12 kg = 840 ml", "over 2½ hours", "Rate = 840 ÷ 2.5 = 336 ml/hour"] },
      { q: "c) Describe FIVE (5) nursing interventions for Master Z during Plan C.", marks: 5,
        points: ["Assist in securing IV access quickly; prepare for intraosseous if IV fails", "Give IV fluid at the ordered rate using an infusion pump", "Reassess every 15–30 minutes: pulse, CRT, consciousness, skin pinch", "Start ORS (about 5 ml/kg/hour) as soon as he can drink, as ordered", "Strict intake and output; monitor urine output", "Check blood glucose and electrolytes as ordered", "Keep warm and observe for signs of fluid overload (puffy eyelids, crepitations)", "Reclassify after completion and inform doctor of progress"] },
    ] },

  { id: "u5-e03", topic: "u5t1", type: "meq",
    scenario: "Master Z, 2 years old, weighing 12 kg, is on IV fluids for dehydration. Over the last 6 hours, his urine output is 54 ml. This morning, after an increase in IV rate, his eyelids look puffy and he is breathing faster.",
    parts: [
      { q: "a) Calculate his urine output in ml/kg/hour and interpret the result.", marks: 3,
        points: ["54 ml ÷ 6 hours = 9 ml/hour", "9 ÷ 12 kg = 0.75 ml/kg/hour", "Below the expected minimum of 1 ml/kg/hour – low urine output, report to doctor"] },
      { q: "b) List FOUR (4) signs of fluid overload in a child.", marks: 4,
        points: ["Periorbital / generalised oedema", "Rapid weight gain", "Tachypnoea, breathlessness, crepitations in lungs", "Raised jugular venous pressure / enlarged liver", "Tachycardia / hypertension"] },
      { q: "c) State THREE (3) immediate nursing actions.", marks: 3,
        points: ["Slow/stop the infusion as per protocol and inform the doctor immediately", "Position upright and give oxygen if SpO₂ is low", "Monitor vital signs, SpO₂ and lung sounds closely", "Strict intake/output, weigh, and review fluid chart", "Prepare diuretic as ordered"] },
    ] },
);

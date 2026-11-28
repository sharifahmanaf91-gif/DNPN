// MEQ pengiraan dehidrasi & cecair (Unit 5)
// Formula yang digunakan:
//   Defisit cecair (ml)   = % dehidrasi × berat (kg) × 10
//   Maintenance (Holliday–Segar, sehari): 100 ml/kg (10 kg pertama) + 50 ml/kg (10 kg kedua) + 20 ml/kg (selebihnya)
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
    scenario: "Miss N, 6 years old, weighing 20 kg, is admitted with acute gastroenteritis. She is assessed as 7% dehydrated. The doctor orders IV fluid to replace deficit plus maintenance over 24 hours.",
    parts: [
      { q: "a) Calculate the fluid deficit.", marks: 1,
        points: ["7 × 20 × 10 = 1400 ml"] },
      { q: "b) Calculate the maintenance fluid for 24 hours.", marks: 2,
        points: ["1000 ml (first 10 kg) + 500 ml (next 10 kg × 50 ml)", "= 1500 ml/24 hours"] },
    ] },
);

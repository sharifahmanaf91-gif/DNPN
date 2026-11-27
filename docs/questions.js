// ============================================================
//  BANK SOALAN DNPN 4222 – edit fail ini sahaja untuk tambah soalan
// ============================================================
//  Setiap "set" = satu topik. Salin satu blok { ... } untuk topik baru.
//
//  MCQ:
//    q        : soalan
//    options  : pilihan jawapan (2–5 pilihan)
//    answer   : nombor pilihan yang betul (MULA DARI 0 → A=0, B=1, C=2, D=3)
//    explain  : penerangan yang ditunjuk selepas pelajar jawab
//
//  MEQ:
//    scenario : kes / senario
//    parts    : sub-soalan, setiap satu ada:
//        q      : soalan
//        marks  : markah penuh
//        points : skema jawapan (1 isi = 1 markah). Pelajar tanda isi yang
//                 mereka tulis untuk dapat markah sendiri (self-assessment).
// ============================================================

window.QUIZ_SETS = [
  {
    id: "termoregulasi-neonat",
    title: "Termoregulasi Neonat & Hipotermia",
    description: "4 cara haba hilang (C-C-R-E), pencegahan dan pengurusan hipotermia neonat.",
    mcq: [
      {
        q: "Why is a newborn at higher risk of heat loss compared to an adult?",
        options: [
          "Thick skin and large amount of subcutaneous fat",
          "Large body surface area to body weight ratio and thin skin",
          "Ability to shiver effectively",
          "Small head in proportion to the body",
        ],
        answer: 1,
        explain: "Neonat ada nisbah luas permukaan badan : berat yang besar, kulit nipis dan lemak bawah kulit sikit, jadi haba cepat hilang. Neonat juga tidak boleh menggigil (shivering) dengan berkesan.",
      },
      {
        q: "A nurse places a newborn on a cold weighing scale without a cloth. This heat loss is through:",
        options: ["Convection", "Radiation", "Conduction", "Evaporation"],
        answer: 2,
        explain: "Conduction = haba pindah bila baby SENTUH permukaan sejuk. Alas penimbang dengan tuala yang dah dipanaskan.",
      },
      {
        q: "A baby's cot is placed under an air-conditioner vent. Which type of heat loss is most likely?",
        options: ["Convection", "Conduction", "Evaporation", "Radiation"],
        answer: 0,
        explain: "Convection = ANGIN / aliran udara bawa haba pergi. Jauhkan baby dari kipas dan aircond, tutup porthole inkubator.",
      },
      {
        q: "Heat loss to a cold window near the cot, even though the baby does not touch it, is called:",
        options: ["Conduction", "Radiation", "Convection", "Evaporation"],
        answer: 1,
        explain: "Radiation = haba TERPANCAR ke objek sejuk berdekatan tanpa sentuhan. Letak katil jauh dari tingkap dan dinding sejuk.",
      },
      {
        q: "The MOST important immediate action to prevent evaporative heat loss after birth is:",
        options: [
          "Give a bath immediately",
          "Place the baby near the window for light",
          "Dry the baby immediately, especially the head, and remove wet linen",
          "Weigh the baby on a bare scale",
        ],
        answer: 2,
        explain: "Evaporation = air atas kulit SEJAT dan bawa haba. Keringkan baby serta-merta (terutama kepala), buang kain basah dan tangguhkan mandi.",
      },
      {
        q: "According to WHO, the normal axillary temperature range for a newborn is:",
        options: ["35.0 – 36.0 °C", "36.0 – 36.4 °C", "36.5 – 37.5 °C", "37.6 – 38.5 °C"],
        answer: 2,
        explain: "WHO: suhu normal neonat 36.5–37.5 °C. 36.0–36.4 °C = hipotermia ringan (cold stress), 32.0–35.9 °C = sederhana, <32 °C = teruk.",
      },
      {
        q: "Newborns produce heat mainly through:",
        options: [
          "Shivering",
          "Non-shivering thermogenesis by brown adipose tissue",
          "Increased crying only",
          "Sweating",
        ],
        answer: 1,
        explain: "Neonat hasilkan haba melalui non-shivering thermogenesis – metabolisme brown fat (lemak perang). Proses ini guna banyak oksigen dan glukosa.",
      },
      {
        q: "Which complication may result from neonatal hypothermia?",
        options: ["Hyperglycaemia", "Hypoglycaemia", "Polycythaemia only", "Hypertension"],
        answer: 1,
        explain: "Cold stress tingkatkan penggunaan glukosa & oksigen → hipoglisemia, hipoksia, asidosis metabolik dan respiratory distress.",
      },
      {
        q: "The first bath for a healthy term newborn should ideally be delayed for:",
        options: ["10 minutes", "1 hour", "At least 24 hours", "7 days"],
        answer: 2,
        explain: "WHO mencadangkan mandi pertama ditangguh sekurang-kurangnya 24 jam (minimum 6 jam jika tidak dapat), dan hanya bila suhu baby stabil.",
      },
      {
        q: "Which intervention helps prevent heat loss in a stable newborn immediately after delivery?",
        options: [
          "Separate baby from mother for observation",
          "Skin-to-skin contact with the mother and put on a cap",
          "Leave baby unclothed under a fan",
          "Use cold stethoscope for assessment",
        ],
        answer: 1,
        explain: "Skin-to-skin dengan ibu + pakai topi (kepala = kawasan besar kehilangan haba). Panaskan tangan dan stetoskop sebelum sentuh baby.",
      },
    ],
    meq: [
      {
        scenario: "Baby A, a term male newborn, was delivered 30 minutes ago in a labour room with the air-conditioner on. He is lying wet on the resuscitaire with the incubator portholes open. His axillary temperature is 35.8 °C, he is lethargic and his skin is cool and mottled.",
        parts: [
          {
            q: "a) Based on the temperature, classify Baby A's condition.",
            marks: 1,
            points: ["Moderate hypothermia (32.0 – 35.9 °C)"],
          },
          {
            q: "b) Identify FOUR (4) mechanisms of heat loss that may be happening to Baby A and give one example from the scenario for each.",
            marks: 4,
            points: [
              "Evaporation – baby is still wet",
              "Convection – air-conditioner / open incubator portholes",
              "Conduction – lying on a cold surface / cold linen",
              "Radiation – cold objects or walls nearby",
            ],
          },
          {
            q: "c) Describe FIVE (5) nursing interventions to manage Baby A.",
            marks: 5,
            points: [
              "Dry the baby immediately, especially the head, and remove wet linen",
              "Rewarm: skin-to-skin with mother or place under radiant warmer / in pre-warmed incubator",
              "Cover with warm blanket and put on a cap",
              "Close incubator portholes, keep away from air-conditioner / fan, reduce draught",
              "Monitor temperature regularly (e.g. every 15–30 min) until stable",
              "Check blood glucose (risk of hypoglycaemia) and encourage early breastfeeding",
              "Observe for respiratory distress / apnoea and inform the doctor",
            ],
          },
        ],
      },
      {
        scenario: "You are assigned to give health education to a first-time mother before discharge on how to keep her newborn warm at home.",
        parts: [
          {
            q: "List FIVE (5) points of health education you would give the mother.",
            marks: 5,
            points: [
              "Dress the baby in suitable layers and put on a cap / socks if the room is cold",
              "Keep the baby away from fan / air-conditioner draught and cold windows",
              "Change wet nappies or clothes immediately",
              "Practise skin-to-skin / kangaroo mother care",
              "Breastfeed frequently (on demand)",
              "Bath quickly in a warm room and dry the baby immediately",
              "Recognise signs of cold: cool hands/feet, lethargy, poor feeding – seek help early",
            ],
          },
        ],
      },
    ],
  },

  // ---------- CONTOH: salin blok di bawah untuk topik baru ----------
  // {
  //   id: "demam-kanak-kanak",
  //   title: "Fever in Children",
  //   description: "Pengurusan demam kanak-kanak.",
  //   mcq: [ { q: "...", options: ["...", "...", "...", "..."], answer: 0, explain: "..." } ],
  //   meq: [ { scenario: "...", parts: [ { q: "...", marks: 2, points: ["...", "..."] } ] } ],
  // },
];

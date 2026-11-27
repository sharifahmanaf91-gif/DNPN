// All times are in seconds, taken from the Whisper transcript of public/narration.wav
// (text corrected by hand: "statuskop" -> stetoskop, "ekon" -> aircond, "NERS kena paka" -> Nurse kena peka).

export const FPS = 30;
export const AUDIO_END = 53.12;
export const TOTAL_SECONDS = 55;

export type Caption = { from: number; to: number; text: string; hl: string[] };

export const CAPTIONS: Caption[] = [
  { from: 0, to: 5, text: "Baby baru lahir cepat sejuk sebab kulit nipis dan lemak bawah kulit sikit.", hl: ["sejuk", "kulit nipis", "lemak"] },
  { from: 5, to: 7.88, text: "Haba badan dia boleh hilang melalui empat cara.", hl: ["empat cara"] },
  { from: 7.88, to: 11.16, text: "Conduction – haba pindah bila baby sentuh benda sejuk.", hl: ["Conduction", "sentuh"] },
  { from: 11.16, to: 14.6, text: "Alas penimbang dengan tuala yang dah dipanaskan,", hl: ["tuala"] },
  { from: 14.6, to: 19.08, text: "panaskan tangan dan stetoskop dulu, buat skin-to-skin dengan ibu.", hl: ["stetoskop", "skin-to-skin"] },
  { from: 19.08, to: 21.92, text: "Convection – angin bawa haba pergi,", hl: ["Convection", "angin"] },
  { from: 21.92, to: 24.12, text: "jauhkan baby dari kipas dan aircond,", hl: ["kipas", "aircond"] },
  { from: 24.12, to: 27.4, text: "tutup porthole inkubator dan panaskan oksigen yang diberi.", hl: ["porthole inkubator", "oksigen"] },
  { from: 27.4, to: 32.28, text: "Radiation – haba terpancar ke objek sejuk berdekatan walaupun baby tak sentuh.", hl: ["Radiation", "objek sejuk"] },
  { from: 32.28, to: 36.92, text: "Letak katil jauh dari tingkap dan dinding sejuk, pakaikan topi pada baby.", hl: ["tingkap", "topi"] },
  { from: 36.92, to: 41.48, text: "Evaporation – air atas kulit sejat dan bawa haba bersama.", hl: ["Evaporation", "sejat"] },
  { from: 41.48, to: 45.8, text: "Keringkan baby serta-merta, terutama kepala, buang kain basah", hl: ["Keringkan", "kepala"] },
  { from: 45.8, to: 48.4, text: "dan tangguhkan mandi sampai suhu stabil.", hl: ["tangguhkan mandi"] },
  { from: 48.4, to: 49, text: "Ingat?", hl: [] },
  { from: 49, to: 50.4, text: "C – C – R – E", hl: [] },
  { from: 50.4, to: 52, text: "Hipotermia boleh dicegah.", hl: ["boleh dicegah"] },
  { from: 52, to: 53.6, text: "Nurse kena peka.", hl: ["peka"] },
];

export type Mode = {
  n: number;
  name: string;
  malay: string;
  icon: string;
  color: string;
  from: number;
  to: number;
  defBefore: string;
  defKey: string;
  defAfter: string;
  tips: { at: number; icon: string; text: string }[];
};

export const MODES: Mode[] = [
  {
    n: 1, name: "CONDUCTION", malay: "Konduksi", icon: "✋", color: "#FF6B35", from: 7.88, to: 19.08,
    defBefore: "Haba pindah bila baby ", defKey: "SENTUH", defAfter: " benda sejuk",
    tips: [
      { at: 11.16, icon: "🧺", text: "Alas penimbang dengan tuala panas" },
      { at: 14.6, icon: "🩺", text: "Panaskan tangan & stetoskop" },
      { at: 16.9, icon: "🤱", text: "Skin-to-skin dengan ibu" },
    ],
  },
  {
    n: 2, name: "CONVECTION", malay: "Perolakan", icon: "🌬️", color: "#2EC4B6", from: 19.08, to: 27.4,
    defBefore: "", defKey: "ANGIN", defAfter: " bawa haba pergi",
    tips: [
      { at: 21.92, icon: "🌀", text: "Jauhkan dari kipas & aircond" },
      { at: 24.12, icon: "🚪", text: "Tutup porthole inkubator" },
      { at: 25.7, icon: "💨", text: "Panaskan oksigen yang diberi" },
    ],
  },
  {
    n: 3, name: "RADIATION", malay: "Sinaran", icon: "🔆", color: "#FFB400", from: 27.4, to: 36.92,
    defBefore: "Haba ", defKey: "TERPANCAR", defAfter: " ke objek sejuk — walaupun tak sentuh",
    tips: [
      { at: 32.28, icon: "🪟", text: "Katil jauh dari tingkap & dinding sejuk" },
      { at: 34.9, icon: "🧢", text: "Pakaikan topi pada baby" },
    ],
  },
  {
    n: 4, name: "EVAPORATION", malay: "Penyejatan", icon: "💧", color: "#4D96FF", from: 36.92, to: 48.4,
    defBefore: "Air atas kulit ", defKey: "SEJAT", defAfter: " & bawa haba bersama",
    tips: [
      { at: 41.48, icon: "🧻", text: "Keringkan serta-merta, terutama kepala" },
      { at: 43.9, icon: "👕", text: "Buang kain basah" },
      { at: 45.8, icon: "🛁", text: "Tangguhkan mandi sampai suhu stabil" },
    ],
  },
];

export const INTRO_COLOR = "#7FD1FF";
export const RECAP_COLOR = "#B388FF";
export const MARKER = "#FFE14D";

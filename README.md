# DNPN 4222 – Video Pembelajaran

Video pendek menegak (1080×1920) untuk DNPN 4222 Paediatric Nursing, dibina dengan [Remotion](https://www.remotion.dev/).

## Video: Termoregulasi Neonat – 4 Cara Haba Hilang

- Hasil akhir: [`docs/media/hipotermia-neonat.mp4`](docs/media/hipotermia-neonat.mp4) (55 s)
- Narration: `public/narration.wav`
- Kandungan: Conduction, Convection, Radiation, Evaporation + tindakan jururawat, rumusan C-C-R-E.
- Ciri: selingan "CARA 1–4", sari kata dengan istilah penting ditanda (highlight), bar kemajuan.

## Struktur

| Fail | Fungsi |
|---|---|
| `src/data.ts` | Teks sari kata, istilah highlight, tips & masa (saat) |
| `src/DNPNVideo.tsx` | Babak, animasi dan selingan |
| `scripts/transcribe.mjs` | Transkripsi narration dengan Whisper (`src/transcript.json`) |

## Cara guna

```bash
npm install
npm run studio   # pratonton & sunting
npm run render   # hasilkan out/hipotermia-neonat.mp4
```

Untuk tukar teks atau masa, edit `src/data.ts` sahaja, kemudian render semula.

> Nota Windows: jika folder projek berada dalam laluan yang sangat panjang, pelayar render mungkin gagal dilancarkan (`ENOENT`). Letak projek di laluan pendek (contoh `C:\proj\DNPN`) atau beri `--browser-executable=<laluan chrome-headless-shell.exe>`.

---

# Bank Soalan DNPN 4222 (folder `docs/`)

Laman web bank soalan MCQ & MEQ ikut silibus (Performa DNPN 4222), dihoskan di GitHub Pages:
**https://sharifahmanaf91-gif.github.io/DNPN/**

Simulasi permainan **Keep Baby Warm** (4 mekanisme kehilangan haba neonat): `docs/keep-baby-warm.html`
→ **https://sharifahmanaf91-gif.github.io/DNPN/keep-baby-warm.html**

| Fail | Fungsi |
|---|---|
| `docs/questions.js` | Bank soalan asas (Unit 1, 3, 5, 7, 8). Setiap soalan ada `topic` (id dari syllabus.js) |
| `docs/questions-u2-u3.js`, `questions-u7.js`, `questions-u8.js`, `questions-u9.js` | Soalan senario gaya NCLEX ikut unit. Fail baru mesti ditambah dalam `index.html` |
| `docs/syllabus.js` | 11 unit & topik ikut Performa |
| `docs/config.js` | E-mel pensyarah & config Firebase (log masuk) |
| `firestore.rules` | Peraturan keselamatan pangkalan data (tampal di Firebase Console) |
| `docs/index.html`, `docs/app.js`, `docs/style.css` | Paparan & logik laman |

## Ciri
- **Bank Soalan** – menu silibus ikut unit/topik; jawab MCQ terus dapat penerangan, MEQ tulis jawapan kemudian buka skema.
- **Practice** – pilih topik, jenis (MCQ/MEQ/campur) dan bilangan; sesi rawak bermarkah, keputusan ikut topik.
- **Test Builder** – pilih soalan, jana kertas soalan + skema jawapan, cetak / simpan PDF.
- **Kemajuan Saya** – sejarah sesi dan penguasaan ikut unit.
- **Dashboard Pensyarah** – markah semua pelajar, purata kelas ikut unit, muat turun CSV (perlu Firebase).

## Mod tempatan vs Firebase
Selagi `firebase.apiKey` dalam `docs/config.js` kosong, laman berjalan tanpa log masuk (pelajar taip nama, markah disimpan dalam peranti sendiri).
Bila config Firebase diisi, pelajar wajib log masuk dengan Google dan markah disimpan dalam Firestore.

### Sediakan Firebase (sekali sahaja)
1. https://console.firebase.google.com → **Create a project** (cth. `dnpn-latihtubi`).
2. **Build → Authentication → Get started → Sign-in method → Google → Enable.**
3. **Authentication → Settings → Authorized domains → Add domain:** `sharifahmanaf91-gif.github.io`
4. **Build → Firestore Database → Create database** (lokasi `asia-southeast1`, *production mode*).
5. **Firestore → Rules:** tampal `firestore.rules` (tukar `EMAIL_PENSYARAH@gmail.com`) → **Publish**.
6. **Project settings → Your apps → Web (</>)** → daftar app → salin nilai `firebaseConfig` ke `docs/config.js`, dan tukar `teacherEmails`.

## Uji di komputer sendiri
`npx http-server docs` kemudian buka http://localhost:8080

## Grafik, video & gamifikasi
| Fail | Fungsi |
|---|---|
| `docs/art.js` | Ilustrasi SVG untuk setiap unit & grafik utama |
| `docs/media.js` | "Nota Visual" setiap topik: video & rajah (`docs/img/`, `docs/media/`) |
| `docs/game.js` | XP, level, streak harian, lencana, combo, confetti |

- **Tambah rajah pada topik:** letak fail dalam `docs/img/`, kemudian tambah `{ src: "img/nama.svg", caption: "..." }` dalam `docs/media.js`.
- **Tambah gambar pada soalan:** tambah `image: "img/nama.png"` pada soalan dalam fail soalan.
- XP, level, streak & lencana disimpan dalam peranti pelajar.

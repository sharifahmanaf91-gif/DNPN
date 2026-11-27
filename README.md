# DNPN 4222 – Video Pembelajaran

Video pendek menegak (1080×1920) untuk DNPN 4222 Paediatric Nursing, dibina dengan [Remotion](https://www.remotion.dev/).

## Video: Termoregulasi Neonat – 4 Cara Haba Hilang

- Hasil akhir: [`videos/hipotermia-neonat.mp4`](videos/hipotermia-neonat.mp4) (55 s)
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

# Laman Latih Tubi MCQ & MEQ (folder `docs/`)

Laman web statik untuk pelajar jawab soalan MCQ dan MEQ. Tiada server atau database. Boleh dihoskan percuma di GitHub Pages.

| Fail | Fungsi |
|---|---|
| `docs/questions.js` | **Bank soalan – edit fail ini sahaja** untuk tambah/ubah soalan & topik |
| `docs/index.html`, `docs/app.js`, `docs/style.css` | Paparan & logik kuiz |

**Ciri:**
- MCQ: pilihan dikocok, maklum balas serta-merta + penerangan, markah akhir & semakan jawapan.
- MEQ: pelajar tulis jawapan dahulu, kemudian buka skema dan tanda isi yang ditulis (self-assessment).
- Rekod 30 latihan terakhir disimpan dalam pelayar pelajar sendiri. Butang *Cetak / Simpan PDF* untuk hantar bukti kepada pensyarah.

**Terbitkan (GitHub Pages):** Repo → *Settings* → *Pages* → *Source: Deploy from a branch* → Branch `main`, folder `/docs` → *Save*.
Pautan untuk pelajar: `https://sharifahmanaf91-gif.github.io/DNPN/`

**Uji di komputer sendiri:** `npx http-server docs`, kemudian buka http://localhost:8080

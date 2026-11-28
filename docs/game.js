// Gamifikasi: XP, level, streak harian, lencana, confetti & toast.
// Disimpan dalam peranti pelajar (localStorage).
(() => {
  const KEY = "dnpn_game";
  const LEVELS = [
    { xp: 0, name: "Pelajar Baru", icon: "🌱" },
    { xp: 100, name: "Probationer", icon: "🩺" },
    { xp: 250, name: "Junior Nurse", icon: "💉" },
    { xp: 500, name: "Staff Nurse", icon: "🏥" },
    { xp: 900, name: "Senior Nurse", icon: "⭐" },
    { xp: 1400, name: "Nurse Educator", icon: "🎓" },
    { xp: 2000, name: "Matron", icon: "👑" },
  ];
  const BADGES = [
    { id: "first", icon: "🚀", name: "Langkah Pertama", desc: "Siapkan sesi Practice pertama" },
    { id: "perfect", icon: "💯", name: "Sempurna", desc: "100% dalam sesi Practice (≥ 5 soalan)" },
    { id: "combo5", icon: "🔥", name: "Combo 5", desc: "5 jawapan MCQ betul berturut-turut" },
    { id: "combo10", icon: "⚡", name: "Combo 10", desc: "10 jawapan MCQ betul berturut-turut" },
    { id: "q50", icon: "📚", name: "50 Soalan", desc: "Jawab 50 soalan berbeza" },
    { id: "q100", icon: "🏅", name: "100 Soalan", desc: "Jawab 100 soalan berbeza" },
    { id: "streak3", icon: "📅", name: "Streak 3 Hari", desc: "Berlatih 3 hari berturut-turut" },
    { id: "streak7", icon: "🗓️", name: "Streak 7 Hari", desc: "Berlatih 7 hari berturut-turut" },
    { id: "meq10", icon: "✍️", name: "Penulis MEQ", desc: "Semak 10 bahagian MEQ dengan skema" },
    { id: "daily", icon: "☀️", name: "Soalan Harian", desc: "Jawab Soalan Harian dengan betul" },
    { id: "allunits", icon: "🧭", name: "Penjelajah", desc: "Jawab soalan dari 5 unit berbeza" },
  ];
  const today = () => new Date().toISOString().slice(0, 10);
  const load = () => { try { return { xp: 0, days: [], answered: {}, badges: [], best: 0, meq: 0, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { return { xp: 0, days: [], answered: {}, badges: [], best: 0, meq: 0 }; } };
  let S = load();
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));

  function streak() {
    const set = new Set(S.days); let n = 0; const d = new Date();
    if (!set.has(today())) d.setDate(d.getDate() - 1); // streak masih hidup jika semalam aktif
    while (set.has(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function level() {
    let i = 0; while (i + 1 < LEVELS.length && S.xp >= LEVELS[i + 1].xp) i++;
    const cur = LEVELS[i], next = LEVELS[i + 1];
    return { n: i + 1, ...cur, next, pct: next ? Math.round(((S.xp - cur.xp) / (next.xp - cur.xp)) * 100) : 100 };
  }

  // ---------- UI: toast & confetti ----------
  function toast(html, cls = "") {
    let box = document.getElementById("toasts");
    if (!box) { box = document.createElement("div"); box.id = "toasts"; document.body.appendChild(box); }
    const t = document.createElement("div"); t.className = "toast " + cls; t.innerHTML = html; box.appendChild(t);
    setTimeout(() => t.classList.add("out"), 2600); setTimeout(() => t.remove(), 3100);
  }
  function confetti(n = 90) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = document.createElement("canvas"); c.className = "confetti"; document.body.appendChild(c);
    const W = (c.width = innerWidth), H = (c.height = innerHeight), x = c.getContext("2d");
    const cols = ["#0e7c86", "#12a3a0", "#ffe066", "#ff7a59", "#7c5cff", "#ec4899", "#10b981"];
    const P = Array.from({ length: n }, () => ({ x: W / 2 + (Math.random() - 0.5) * 120, y: H * 0.35, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 14 - 4, s: 5 + Math.random() * 6, r: Math.random() * 6, c: cols[(Math.random() * cols.length) | 0] }));
    let f = 0;
    (function tick() {
      x.clearRect(0, 0, W, H);
      P.forEach((p) => { p.vy += 0.45; p.x += p.vx; p.y += p.vy; p.r += 0.2; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); });
      if (++f < 110) requestAnimationFrame(tick); else c.remove();
    })();
  }
  function pop(el, text) {
    if (!el) return; const r = el.getBoundingClientRect();
    const s = document.createElement("div"); s.className = "xppop"; s.textContent = text;
    s.style.left = r.right - 60 + "px"; s.style.top = r.top + scrollY + "px"; document.body.appendChild(s);
    setTimeout(() => s.remove(), 1100);
  }

  // ---------- core ----------
  function touchDay() { if (!S.days.includes(today())) { S.days.push(today()); S.days = S.days.slice(-120); } }
  function unlock(id) {
    if (S.badges.includes(id)) return; S.badges.push(id); save();
    const b = BADGES.find((x) => x.id === id);
    toast(`<span class="ti">${b.icon}</span><div><b>Lencana baru!</b><br>${b.name}</div>`, "badge"); confetti(60);
    window.dispatchEvent(new Event("game"));
  }
  function addXP(n, el) {
    const before = level().n; S.xp += n; touchDay(); save();
    if (el) pop(el, `+${n} XP`);
    const L = level(); if (L.n > before) { toast(`<span class="ti">${L.icon}</span><div><b>Naik level!</b><br>Level ${L.n}: ${L.name}</div>`, "level"); confetti(120); }
    const st = streak(); if (st >= 3) unlock("streak3"); if (st >= 7) unlock("streak7");
    window.dispatchEvent(new Event("game"));
  }
  // MCQ answered; returns xp awarded
  function answer(q, correct, el, unitId) {
    const first = !(q.id in S.answered);
    if (first || (correct && !S.answered[q.id])) S.answered[q.id] = !!correct;
    if (unitId) { S.units = S.units || {}; S.units[unitId] = 1; if (Object.keys(S.units).length >= 5) unlock("allunits"); }
    const n = Object.keys(S.answered).length; if (n >= 50) unlock("q50"); if (n >= 100) unlock("q100");
    const xp = correct ? (first ? 10 : 3) : 1; addXP(xp, el); return xp;
  }
  function combo(n) { if (n > S.best) { S.best = n; save(); } if (n >= 5) unlock("combo5"); if (n >= 10) unlock("combo10"); }
  function meqPart(marks, el) { S.meq++; save(); if (S.meq >= 10) unlock("meq10"); if (marks) addXP(marks * 4, el); else { touchDay(); save(); } }
  function sessionDone(score, total, count) { unlock("first"); if (count >= 5 && score === total) unlock("perfect"); if (total && score / total >= 0.8) confetti(); }
  function dailyDone(correct) { S.daily = today(); save(); if (correct) unlock("daily"); }
  function dailyQuestion(QS) {
    const mcq = QS.filter((q) => q.type === "mcq"); if (!mcq.length) return null;
    let h = 0; for (const c of today()) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return mcq[h % mcq.length];
  }
  // topic mastery: share of topic MCQs answered correctly at least once
  function mastery(list) { const m = list.filter((q) => q.type === "mcq"); if (!m.length) return null; return Math.round((m.filter((q) => S.answered[q.id]).length / m.length) * 100); }

  window.GAME = {
    LEVELS, BADGES, get state() { return S; }, streak, level, addXP, answer, combo, meqPart, sessionDone,
    dailyQuestion, dailyDone, dailyDoneToday: () => S.daily === today(), mastery, confetti, toast,
  };
})();

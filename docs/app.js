// DNPN 4222 – Bank Soalan (SPA tanpa build, hash routing)
const CFG = window.APP_CONFIG || {};
const COURSE = window.COURSE || { code: "", name: "" };
const SYL = window.SYLLABUS || [];
const QS = window.QUESTIONS || [];
const ART = window.ART || { unit: {}, colors: {}, hero: "" };
const MEDIA = window.MEDIA || {};
const G = window.GAME;
const app = document.getElementById("app");
const LET = "ABCDE";

// ---------- helpers ----------
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fmtDate = (ms) => new Date(ms).toLocaleString("ms-MY", { dateStyle: "medium", timeStyle: "short" });

// Susun semula pilihan MCQ secara tetap (ikut id soalan) supaya jawapan betul tidak
// sentiasa di kedudukan yang sama. Susunan sama setiap kali, jadi kertas & skema konsisten.
QS.forEach((q) => {
  if (q.type !== "mcq") return;
  let h = 2166136261; for (const c of q.id) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const rnd = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) / 4294967296);
  const idx = q.options.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  q.options = idx.map((i) => q.options[i]);
  q.answer = idx.indexOf(q.answer);
});

const topicById = {}, unitByTopic = {}, unitById = {};
SYL.forEach((u, ui) => { u.no = ui + 1; unitById[u.id] = u; u.topics.forEach((t) => { topicById[t.id] = t; unitByTopic[t.id] = u; }); });
const qOfTopic = (tid) => QS.filter((q) => q.topic === tid);
const qOfUnit = (uid) => QS.filter((q) => unitByTopic[q.topic]?.id === uid);
const marksOf = (q) => (q.type === "mcq" ? 1 : q.parts.reduce((a, p) => a + p.marks, 0));
const countPills = (list) => {
  const m = list.filter((q) => q.type === "mcq").length, e = list.length - m;
  return `<span class="pill mcq">${m} MCQ</span><span class="pill meq">${e} MEQ</span>`;
};

// ---------- user / storage ----------
let user = null;           // {uid, name, email}
let fb = null;             // firebase handles when cloud mode is on
const cloudOn = !!CFG.firebase?.apiKey;
const isTeacher = () => !!(user?.email && (CFG.teacherEmails || []).map((e) => e.toLowerCase()).includes(user.email.toLowerCase()));

const local = {
  get name() { return localStorage.getItem("dnpn_name") || ""; },
  set name(v) { localStorage.setItem("dnpn_name", v); },
  results() { try { return JSON.parse(localStorage.getItem("dnpn_results") || "[]"); } catch { return []; } },
  addResult(r) { const a = local.results(); a.unshift(r); localStorage.setItem("dnpn_results", JSON.stringify(a.slice(0, 200))); },
};

async function initCloud() {
  const base = "https://www.gstatic.com/firebasejs/10.12.2/";
  const [{ initializeApp }, A, F] = await Promise.all([
    import(base + "firebase-app.js"), import(base + "firebase-auth.js"), import(base + "firebase-firestore.js"),
  ]);
  const fapp = initializeApp(CFG.firebase);
  fb = { A, F, auth: A.getAuth(fapp), db: F.getFirestore(fapp) };
  await new Promise((res) => A.onAuthStateChanged(fb.auth, (u) => {
    user = u ? { uid: u.uid, name: u.displayName || u.email, email: u.email } : null;
    res(); route();
  }));
}
const signIn = () => fb.A.signInWithPopup(fb.auth, new fb.A.GoogleAuthProvider()).catch((e) => alert("Log masuk gagal: " + e.message));
const signOut = () => (fb ? fb.A.signOut(fb.auth) : (local.name = "", user = null, route()));

async function saveResult(r) {
  r = { ...r, name: user.name, email: user.email || "" };
  if (fb) {
    try { await fb.F.addDoc(fb.F.collection(fb.db, "results"), { ...r, uid: user.uid, at: fb.F.serverTimestamp() }); }
    catch (e) { alert("Markah tidak dapat disimpan ke pelayan: " + e.message); }
  } else local.addResult({ ...r, at: Date.now() });
}
const norm = (d) => ({ ...d, at: d.at?.toMillis ? d.at.toMillis() : d.at || Date.now() });
async function myResults() {
  if (!fb) return local.results();
  const F = fb.F;
  const s = await F.getDocs(F.query(F.collection(fb.db, "results"), F.where("uid", "==", user.uid)));
  return s.docs.map((d) => norm(d.data())).sort((a, b) => b.at - a.at);
}
async function allResults() {
  const F = fb.F;
  const s = await F.getDocs(F.query(F.collection(fb.db, "results"), F.orderBy("at", "desc"), F.limit(2000)));
  return s.docs.map((d) => norm(d.data()));
}

// ---------- chrome ----------
function renderChrome(active) {
  const links = [["home", "#/", "Utama"], ["bank", "#/bank", "Bank Soalan"], ["practice", "#/practice", "Practice"],
    ["builder", "#/builder", "Test Builder"], ["progress", "#/progress", "Kemajuan Saya"]];
  if (isTeacher()) links.push(["teacher", "#/teacher", "Dashboard Pensyarah"]);
  $("#nav").innerHTML = user ? links.map(([k, h, t]) => `<a href="${h}" class="${k === active ? "on" : ""}">${t}</a>`).join("") : "";
  $("#userbox").innerHTML = user
    ? `<a href="#/progress" class="chip" id="gchip"></a><span class="uname">👤 ${esc(user.name)}</span><button class="btn ghost sm" id="out">${fb ? "Log keluar" : "Tukar nama"}</button>` : "";
  const out = $("#out"); if (out) out.onclick = signOut;
  updateChip();
}
function updateChip() {
  const c = $("#gchip"); if (!c) return;
  const L = G.level(), st = G.streak();
  c.innerHTML = `<span title="Streak harian">🔥 ${st}</span><span title="Level ${L.n}: ${L.name}">${L.icon} ${G.state.xp} XP</span>`;
}
window.addEventListener("game", updateChip);

// ---------- media helpers ----------
const unitIcon = (u, cls = "uicon") => `<span class="${cls}">${ART.unit[u.id] || ""}</span>`;
const qImage = (q) => (q.image ? `<figure class="qimg"><img src="${esc(q.image)}" alt="${esc(q.imageAlt || "Rajah soalan")}" data-zoom loading="lazy"/></figure>` : "");
function visualNotes(tid) {
  const m = MEDIA[tid]; if (!m) return "";
  return `<div class="card visual"><h2>🎬 Nota Visual</h2><div class="vgrid">
    ${m.video ? `<figure><video src="${esc(m.video.src)}" controls preload="metadata" playsinline></video><figcaption>${esc(m.video.caption || "")}</figcaption></figure>` : ""}
    ${(m.images || []).map((im) => `<figure><img src="${esc(im.src)}" alt="${esc(im.caption || "")}" data-zoom loading="lazy"/><figcaption>${esc(im.caption || "")} <span class="muted">· klik untuk besarkan</span></figcaption></figure>`).join("")}
  </div></div>`;
}
document.addEventListener("click", (e) => {
  const img = e.target.closest("[data-zoom]"); if (!img) return;
  const lb = document.createElement("div"); lb.className = "lightbox";
  lb.innerHTML = `<img src="${img.getAttribute("src")}" alt=""/><button class="btn sm">Tutup ✕</button>`;
  lb.onclick = () => lb.remove(); document.body.appendChild(lb);
});

// ---------- router ----------
function route() {
  if (cloudOn && !fb) return;
  const [path, qs] = location.hash.replace(/^#\/?/, "").split("?");
  const parts = path.split("/").filter(Boolean);
  const params = new URLSearchParams(qs || "");
  if (!user && !cloudOn && local.name) user = { uid: "local", name: local.name, email: "" };
  if (!user) { renderChrome(""); return viewLogin(); }
  const page = parts[0] || "home";
  renderChrome(page);
  window.scrollTo(0, 0);
  const views = { home: viewHome, bank: () => viewBank(parts[1]), practice: () => viewPractice(params), builder: viewBuilder, progress: viewProgress, teacher: viewTeacher };
  (views[page] || viewHome)();
}
window.addEventListener("hashchange", route);

// ---------- login ----------
function viewLogin() {
  app.innerHTML = `<div class="narrow"><div class="card hero herogrid">
    <div><div class="kicker">${esc(COURSE.code)} ${esc(COURSE.name)}</div><h1>Latih tubi jadi <span class="hl">lebih seronok</span>.</h1>
    <p>Soalan senario MCQ & MEQ ikut silibus. Kumpul XP, naik level, kumpul lencana dan jaga streak harian anda! 🔥</p></div>
    <div class="heroart">${ART.hero}</div></div>
    <div class="card">${cloudOn
      ? `<h2>Log masuk</h2><p class="muted">Gunakan akaun Google (Gmail) anda. Markah latihan anda akan disimpan dan boleh dilihat oleh pensyarah.</p>
         <button class="btn" id="g">Log masuk dengan Google</button>`
      : `<h2>Masukkan nama anda</h2>
         <input type="text" id="nm" placeholder="Contoh: Nur Aisyah binti Ali" />
         <div class="row" style="margin-top:12px"><button class="btn" id="go">Mula</button></div>
         <p class="muted small">Mod tempatan: markah disimpan dalam peranti ini sahaja.</p>`}</div></div>`;
  if (cloudOn) $("#g").onclick = signIn;
  else {
    const go = () => { const v = $("#nm").value.trim(); if (!v) return $("#nm").focus(); local.name = v; route(); };
    $("#go").onclick = go; $("#nm").onkeydown = (e) => e.key === "Enter" && go();
  }
}

// ---------- home ----------
function viewHome() {
  const mcq = QS.filter((q) => q.type === "mcq").length;
  const L = G.level(), st = G.streak(), dq = G.dailyQuestion(QS);
  const first = user.name.split(" ")[0];
  app.innerHTML = `
    <div class="card hero herogrid">
      <div>
        <div class="kicker">Hai ${esc(first)} 👋</div>
        <h1>Jom jadi <span class="hl">nurse</span> yang power!</h1>
        <p>${esc(COURSE.code)} ${esc(COURSE.name)}: jawab soalan senario, kumpul XP, naik level dan pecahkan streak anda.</p>
        <div class="row" style="margin-top:16px"><a class="btn white" href="#/practice">⚡ Mula Practice</a><a class="btn outline-w" href="#/bank">📚 Bank Soalan</a></div>
        <div class="stats"><div><b>${SYL.length}</b>Unit</div><div><b>${mcq}</b>MCQ</div><div><b>${QS.length - mcq}</b>MEQ</div></div>
      </div>
      <div class="heroart">${ART.hero}</div>
    </div>
    <div class="homegrid">
      <div class="card levelcard" id="lvl"></div>
      <div class="card daily" id="daily"></div>
    </div>
    <h2 class="sec">🗂️ Pilih Unit</h2>
    <div class="grid">${SYL.map((u) => {
      const list = qOfUnit(u.id), m = G.mastery(list), col = ART.colors[u.id] || "#0e7c86";
      return `<a class="card unit" href="#/bank/${(u.topics.find((t) => qOfTopic(t.id).length) || u.topics[0]).id}" style="--uc:${col}">
        <div class="row" style="gap:12px;align-items:flex-start">${unitIcon(u)}
          <div style="flex:1"><div class="no">UNIT ${u.no}</div><h3>${esc(u.title)}</h3></div></div>
        <div class="pills">${countPills(list)}</div>
        ${m === null ? `<div class="small muted" style="margin-top:10px">Soalan akan datang ✨</div>`
          : `<div class="mbar"><div style="width:${m}%"></div></div><div class="small muted">${m}% dikuasai</div>`}</a>`;
    }).join("")}</div>`;
  renderDaily(dq);
  renderLevelCard();
}

function renderLevelCard() {
  const box = $("#lvl"); if (!box) return;
  const L = G.level(), st = G.streak();
  box.innerHTML = `<div class="row spread"><div><div class="muted small">LEVEL ${L.n}</div><h2 style="margin:0">${L.icon} ${esc(L.name)}</h2></div>
      <div class="streak ${st ? "on" : ""}"><b>🔥 ${st}</b><span>hari streak</span></div></div>
    <div class="xpbar"><div style="width:${L.pct}%"></div></div>
    <div class="small muted">${G.state.xp} XP ${L.next ? `· ${L.next.xp - G.state.xp} XP lagi ke <b>${esc(L.next.name)}</b> ${L.next.icon}` : "· Level maksimum! 👑"}</div>
    <div class="small" style="margin:14px 0 6px;font-weight:700">Lencana ${G.state.badges.length}/${G.BADGES.length}</div>
    <div class="row" style="gap:6px">${G.BADGES.map((b) => `<span class="mini ${G.state.badges.includes(b.id) ? "got" : ""}" title="${esc(b.name)}: ${esc(b.desc)}">${b.icon}</span>`).join("")}</div>
    <a href="#/progress" class="small" style="display:inline-block;margin-top:10px">Lihat semua lencana →</a>`;
}
window.addEventListener("game", renderLevelCard);

function renderDaily(q) {
  const box = $("#daily"); if (!box || !q) return;
  const u = unitByTopic[q.topic], done = G.dailyDoneToday();
  box.innerHTML = `<div class="row spread"><h2 style="margin:0">☀️ Soalan Harian</h2><span class="pill">${done ? "Selesai hari ini ✓" : "+10 XP"}</span></div>
    <div class="small muted" style="margin:6px 0">Unit ${u.no} · ${esc(topicById[q.topic].title)}</div>
    <div class="qtext">${esc(q.q)}</div>
    ${q.options.map((o, i) => `<button class="opt" data-i="${i}" ${done ? "disabled" : ""}><b>${LET[i]}.</b><span>${esc(o)}</span></button>`).join("")}
    <div class="fb">${done ? `<div class="muted small">Datang lagi esok untuk soalan baru! 🌙</div>` : ""}</div>`;
  if (done) { $$(".opt", box).forEach((o) => +o.dataset.i === q.answer && o.classList.add("correct")); return; }
  $$(".opt", box).forEach((b) => (b.onclick = () => {
    const pick = +b.dataset.i, ok = pick === q.answer;
    $$(".opt", box).forEach((o) => { o.disabled = true; const i = +o.dataset.i; if (i === q.answer) o.classList.add("correct"); else if (i === pick) o.classList.add("wrong"); });
    $(".fb", box).innerHTML = explainBox(q, ok, LET[q.answer]);
    G.answer(q, ok, b, u.id); G.dailyDone(ok); if (ok) G.confetti(70);
  }));
}

// ---------- question bank ----------
function sideTree(activeTopic) {
  return `<aside class="side">${SYL.map((u) => `
    <details ${unitByTopic[activeTopic]?.id === u.id ? "open" : ""}>
      <summary>Unit ${u.no}. ${esc(u.title)}</summary>
      ${u.topics.map((t) => { const n = qOfTopic(t.id).length;
        return `<a href="#/bank/${t.id}" class="${t.id === activeTopic ? "on" : ""}"><span>${esc(t.title)}</span><span class="cnt ${n ? "" : "zero"}">${n}</span></a>`; }).join("")}
    </details>`).join("")}</aside>`;
}

function viewBank(tid) {
  if (!topicById[tid]) tid = (SYL.flatMap((u) => u.topics).find((t) => qOfTopic(t.id).length) || SYL[0].topics[0]).id;
  const t = topicById[tid], u = unitByTopic[tid], list = qOfTopic(tid);
  app.innerHTML = `<div class="layout">${sideTree(tid)}<section>
    <div class="card topichead" style="--uc:${ART.colors[u.id] || "#0e7c86"}">
      <div class="row" style="gap:14px;align-items:center">${unitIcon(u, "uicon lg")}
        <div style="flex:1"><div class="muted small">Unit ${u.no} · ${esc(u.title)}</div><h1>${esc(t.title)}</h1></div></div>
      <div class="row spread"><div class="pills">${countPills(list)}${G.mastery(list) !== null ? `<span class="pill">🎯 ${G.mastery(list)}% dikuasai</span>` : ""}</div>
        ${list.length ? `<a class="btn sm" href="#/practice?topics=${tid}">⚡ Practice topik ini</a>` : ""}</div>
      <p class="muted small" style="margin-bottom:0">Cuba jawab dahulu sebelum buka jawapan. Jawapan betul kali pertama = <b>+10 XP</b>. Guna <b>Practice</b> untuk sesi bermarkah.</p>
    </div>
    ${visualNotes(tid)}
    ${list.length ? list.map((q, i) => (q.type === "mcq" ? mcqCard(q, i + 1) : meqCard(q, i + 1))).join("")
      : `<div class="card empty">Belum ada soalan untuk topik ini.</div>`}
  </section></div>`;
  bindBankCards();
}

function mcqCard(q, n) {
  return `<div class="card" data-q="${q.id}">
    <div class="qhead"><span class="muted small">Soalan ${n}</span><span class="pill mcq">MCQ</span></div>
    ${qImage(q)}<div class="qtext">${esc(q.q)}</div>
    ${q.options.map((o, i) => `<button class="opt" data-i="${i}"><b>${LET[i]}.</b><span>${esc(o)}</span></button>`).join("")}
    <div class="fb"></div></div>`;
}
function meqCard(q, n) {
  return `<div class="card" data-q="${q.id}">
    <div class="qhead"><span class="muted small">Soalan ${n}</span><span class="pill meq">MEQ · ${marksOf(q)} markah</span></div>
    <div class="scenario"><b>🩺 Senario:</b> ${esc(q.scenario)}</div>${qImage(q)}
    ${q.parts.map((p, k) => `<div class="part"><div class="pq">${esc(p.q)} <span class="marks">(${p.marks} markah)</span></div>
      <textarea placeholder="Tulis jawapan anda di sini…"></textarea>
      <div class="row" style="margin-top:6px"><button class="btn ghost sm" data-show="${k}">Tunjuk skema</button></div>
      <div class="scheme" data-scheme="${k}" hidden><b>Skema jawapan</b> <span class="muted small">(1 isi = 1 markah, maks ${p.marks})</span>
        <ul>${p.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul></div></div>`).join("")}
  </div>`;
}
function bindBankCards() {
  $$("[data-q]").forEach((card) => {
    const q = QS.find((x) => x.id === card.dataset.q);
    if (q.type === "mcq") {
      $$(".opt", card).forEach((b) => (b.onclick = () => {
        const pick = +b.dataset.i;
        $$(".opt", card).forEach((o) => { o.disabled = true; const i = +o.dataset.i; if (i === q.answer) o.classList.add("correct"); else if (i === pick) o.classList.add("wrong"); });
        $(".fb", card).innerHTML = explainBox(q, pick === q.answer, LET[q.answer]);
        G.answer(q, pick === q.answer, b, unitByTopic[q.topic].id);
        if (pick === q.answer) card.classList.add("flash-ok"); else card.classList.add("shake");
      }));
    } else {
      $$("[data-show]", card).forEach((b) => (b.onclick = () => { $(`[data-scheme="${b.dataset.show}"]`, card).hidden = false; b.remove(); G.meqPart(0); }));
    }
  });
}
const explainBox = (q, ok, letter) => `<div class="explain ${ok ? "good" : "bad"}"><b>${ok ? "✅ Betul!" : "❌ Kurang tepat."}</b>
  Jawapan: <b>${letter}. ${esc(q.options[q.answer])}</b>${q.explain ? `<div style="margin-top:6px">${esc(q.explain)}</div>` : ""}</div>`;

// ---------- topic picker (practice + builder) ----------
function topicPicker(selected) {
  return `<div class="picker">${SYL.map((u) => {
    const n = qOfUnit(u.id).length;
    const allOn = u.topics.every((t) => selected.has(t.id));
    return `<details ${u.topics.some((t) => selected.has(t.id)) ? "open" : ""}>
      <summary><input type="checkbox" data-unit="${u.id}" ${allOn ? "checked" : ""} ${n ? "" : "disabled"}/> <b>Unit ${u.no}.</b> ${esc(u.title)} <span class="cnt ${n ? "" : "zero"}">(${n})</span></summary>
      <div class="topics">${u.topics.map((t) => { const c = qOfTopic(t.id).length;
        return `<label><input type="checkbox" data-topic="${t.id}" ${selected.has(t.id) ? "checked" : ""} ${c ? "" : "disabled"}/> ${esc(t.title)} <span class="cnt ${c ? "" : "zero"}">(${c})</span></label>`; }).join("")}</div>
    </details>`; }).join("")}</div>`;
}
function bindPicker(root, onChange) {
  $$("[data-unit]", root).forEach((cb) => {
    cb.onclick = (e) => e.stopPropagation();
    cb.onchange = () => { $$(`[data-topic]`, cb.closest("details")).forEach((t) => { if (!t.disabled) t.checked = cb.checked; }); onChange(); };
  });
  $$("[data-topic]", root).forEach((cb) => (cb.onchange = () => {
    const d = cb.closest("details"), all = $$("[data-topic]:not(:disabled)", d);
    $("[data-unit]", d).checked = all.length && all.every((x) => x.checked); onChange();
  }));
}
const pickedTopics = (root) => $$("[data-topic]:checked", root).map((x) => x.dataset.topic);

// ---------- practice ----------
function viewPractice(params) {
  const pre = new Set((params.get("topics") || "").split(",").filter((x) => topicById[x]));
  let type = "mixed", count = 10;
  app.innerHTML = `<div class="narrow">
    <div class="card"><h1>Practice</h1><p class="muted">Pilih topik, jenis soalan dan bilangan. Soalan dipilih secara rawak dan markah anda direkod.</p></div>
    <div class="card" id="cfg">
      <h3>1. Topik</h3>
      <div class="row" style="margin-bottom:10px"><button class="btn ghost sm" id="all">Pilih semua</button><button class="btn ghost sm" id="none">Kosongkan</button></div>
      ${topicPicker(pre)}
      <h3 style="margin-top:16px">2. Jenis soalan</h3>
      <div class="seg" id="type"><button data-v="mixed" class="on">Campur</button><button data-v="mcq">MCQ</button><button data-v="meq">MEQ</button></div>
      <h3 style="margin-top:16px">3. Bilangan soalan</h3>
      <div class="seg" id="count"><button data-v="5">5</button><button data-v="10" class="on">10</button><button data-v="20">20</button><button data-v="999">Semua</button></div>
      <div class="row spread" style="margin-top:20px"><span class="muted" id="avail"></span><button class="btn" id="start">Mula Practice</button></div>
    </div></div>`;
  const cfg = $("#cfg");
  const pool = () => { const ts = new Set(pickedTopics(cfg)); return QS.filter((q) => ts.has(q.topic) && (type === "mixed" || q.type === type)); };
  const upd = () => { const n = pool().length; $("#avail").textContent = `${n} soalan tersedia · sesi ini: ${Math.min(n, count)} soalan`; $("#start").disabled = !n; };
  bindPicker(cfg, upd);
  const setAll = (v) => { $$("[data-topic]:not(:disabled),[data-unit]:not(:disabled)", cfg).forEach((c) => (c.checked = v)); upd(); };
  $("#all").onclick = () => setAll(true); $("#none").onclick = () => setAll(false);
  $$("#type button").forEach((b) => (b.onclick = () => { $$("#type button").forEach((x) => x.classList.remove("on")); b.classList.add("on"); type = b.dataset.v; upd(); }));
  $$("#count button").forEach((b) => (b.onclick = () => { $$("#count button").forEach((x) => x.classList.remove("on")); b.classList.add("on"); count = +b.dataset.v; upd(); }));
  $("#start").onclick = () => runSession(shuffle(pool()).slice(0, count), type);
  if (!pre.size) setAll(true); else upd();
}

function runSession(items, type) {
  // st[i]: mcq → {pick, order}; meq → {texts[], open[], ticks[][]}
  const st = items.map((q) => (q.type === "mcq" ? { pick: null, order: shuffle(q.options.map((_, i) => i)) }
    : { texts: q.parts.map(() => ""), open: q.parts.map(() => false), ticks: q.parts.map(() => []) }));
  let i = 0, run = 0;
  const xp0 = G.state.xp;
  const show = () => {
    const q = items[i], s = st[i], u = unitByTopic[q.topic];
    const done = q.type === "mcq" ? s.pick !== null : s.open.every(Boolean);
    let body;
    if (q.type === "mcq") {
      body = `${qImage(q)}<div class="qtext">${esc(q.q)}</div>${s.order.map((oi, k) => {
        let c = ""; if (s.pick !== null) { if (oi === q.answer) c = "correct"; else if (oi === s.pick) c = "wrong"; }
        return `<button class="opt ${c}" data-oi="${oi}" ${s.pick !== null ? "disabled" : ""}><b>${LET[k]}.</b><span>${esc(q.options[oi])}</span></button>`; }).join("")}
        ${s.pick !== null ? explainBox(q, s.pick === q.answer, LET[s.order.indexOf(q.answer)]) : ""}`;
    } else {
      body = `<div class="scenario"><b>🩺 Senario:</b> ${esc(q.scenario)}</div>${qImage(q)}${q.parts.map((p, k) => `
        <div class="part"><div class="pq">${esc(p.q)} <span class="marks">(${p.marks} markah)</span></div>
        <textarea data-k="${k}" ${s.open[k] ? "readonly" : ""} placeholder="Tulis jawapan anda di sini…">${esc(s.texts[k])}</textarea>
        ${s.open[k] ? `<div class="scheme"><b>Skema jawapan</b> <span class="muted small">Tanda isi yang ADA dalam jawapan anda (maks ${p.marks})</span>
            ${p.points.map((pt, j) => `<label><input type="checkbox" data-k="${k}" data-j="${j}" ${s.ticks[k].includes(j) ? "checked" : ""}/><span>${esc(pt)}</span></label>`).join("")}
            <b>Markah: <span id="g${k}">${Math.min(s.ticks[k].length, p.marks)}</span> / ${p.marks}</b></div>`
          : `<div class="row" style="margin-top:6px"><button class="btn ghost sm" data-open="${k}">Semak dengan skema</button></div>`}</div>`).join("")}`;
    }
    app.innerHTML = `<div class="narrow"><div class="card">
      <div class="row spread small muted"><span>Unit ${u.no} · ${esc(topicById[q.topic].title)}</span><span>Soalan ${i + 1} / ${items.length}</span></div>
      <div class="progress"><div style="width:${pct(i + (done ? 1 : 0), items.length)}%"></div></div>
      <div class="qhead"><span class="combo ${run >= 2 ? "on" : ""}">${run >= 2 ? `🔥 Combo x${run}` : ""}</span><span class="pill ${q.type}">${q.type.toUpperCase()}${q.type === "meq" ? " · " + marksOf(q) + " markah" : ""}</span></div>
      ${body}
      <div class="row spread" style="margin-top:14px"><button class="btn ghost sm" id="quit">Tamat awal</button>
        <button class="btn" id="nx" ${q.type === "mcq" && !done ? "disabled" : ""}>${i + 1 < items.length ? "Seterusnya →" : "Lihat keputusan"}</button></div>
    </div></div>`;
    $$(".opt").forEach((b) => (b.onclick = () => {
      s.pick = +b.dataset.oi; const ok = s.pick === q.answer;
      run = ok ? run + 1 : 0; G.combo(run); show();
      G.answer(q, ok, $(".opt.correct"), u.id);
      $(".narrow .card").classList.add(ok ? "flash-ok" : "shake");
      if (ok && (run === 3 || run === 5 || (run && run % 10 === 0))) G.toast(`<span class="ti">🔥</span><div><b>Combo x${run}!</b><br>Teruskan!</div>`);
    }));
    $$("textarea[data-k]").forEach((t) => (t.oninput = () => (s.texts[+t.dataset.k] = t.value)));
    $$("[data-open]").forEach((b) => (b.onclick = () => {
      const k = +b.dataset.open;
      if (!s.texts[k].trim() && !confirm("Anda belum tulis jawapan. Buka skema juga?")) return;
      s.open[k] = true; show();
    }));
    $$(".scheme input").forEach((cb) => (cb.onchange = () => {
      const k = +cb.dataset.k, j = +cb.dataset.j;
      s.ticks[k] = cb.checked ? [...s.ticks[k], j] : s.ticks[k].filter((x) => x !== j);
      $("#g" + k).textContent = Math.min(s.ticks[k].length, q.parts[k].marks);
    }));
    $("#nx").onclick = () => {
      if (q.type === "meq" && !done && !confirm("Ada bahagian yang belum disemak dengan skema (dikira 0 markah). Teruskan?")) return;
      if (q.type === "meq") q.parts.forEach((p, k) => s.open[k] && G.meqPart(Math.min(s.ticks[k].length, p.marks)));
      if (++i < items.length) { show(); window.scrollTo(0, 0); } else finish(items.length);
    };
    $("#quit").onclick = () => { if (confirm("Tamatkan sesi sekarang? Soalan yang belum dijawab tidak dikira.")) finish(i + (done ? 1 : 0)); };
  };
  const finish = async (n) => {
    const used = items.slice(0, n);
    if (!used.length) return (location.hash = "#/practice");
    const perTopic = {}; let score = 0, total = 0;
    const rows = used.map((q, k) => {
      const s = st[k], got = q.type === "mcq" ? (s.pick === q.answer ? 1 : 0) : q.parts.reduce((a, p, j) => a + Math.min(s.ticks[j].length, p.marks), 0);
      const max = marksOf(q); score += got; total += max;
      const pt = (perTopic[q.topic] ||= { score: 0, total: 0 }); pt.score += got; pt.total += max;
      return { q, s, got, max };
    });
    app.innerHTML = `<div class="narrow"><div class="card"><p class="muted">Menyimpan keputusan…</p></div></div>`;
    await saveResult({ mode: "practice", type, score, total, count: used.length, topics: Object.keys(perTopic), perTopic });
    G.sessionDone(score, total, used.length);
    const gained = G.state.xp - xp0;
    const when = fmtDate(Date.now());
    app.innerHTML = `<div class="narrow">
      <div class="card"><div class="muted small">${esc(user.name)} · Practice · ${when}</div>
        <div class="big">${score} / ${total}</div><div>${pct(score, total)}% – ${feedback(pct(score, total))}</div>
        <div class="row" style="margin-top:10px"><span class="pill big-pill">✨ +${gained} XP</span><span class="pill big-pill">${G.level().icon} Level ${G.level().n}</span><span class="pill big-pill">🔥 ${G.streak()} hari</span></div>
        <div class="row noprint" style="margin-top:14px"><a class="btn" href="#/practice">Practice lagi</a>
          <button class="btn ghost" onclick="print()">Cetak / Simpan PDF</button><a class="btn ghost" href="#/progress">Kemajuan saya</a></div></div>
      <div class="card"><h2>Ikut topik</h2><table><tr><th>Topik</th><th>Markah</th><th></th></tr>
        ${Object.entries(perTopic).map(([t, v]) => `<tr><td>Unit ${unitByTopic[t].no} · ${esc(topicById[t].title)}</td><td>${v.score}/${v.total}</td><td style="width:35%"><div class="bar"><div style="width:${pct(v.score, v.total)}%"></div></div></td></tr>`).join("")}</table></div>
      <div class="card"><h2>Semakan jawapan</h2><table><tr><th>#</th><th>Soalan</th><th>Markah</th></tr>
        ${rows.map((r, k) => `<tr><td>${k + 1}</td><td>${esc(r.q.type === "mcq" ? r.q.q : r.q.scenario)}
          ${r.q.type === "mcq" ? `<div class="small muted">Jawapan anda: ${esc(r.q.options[r.s.pick] ?? "–")} · Betul: <b>${esc(r.q.options[r.q.answer])}</b></div>` : ""}</td>
          <td class="${r.got === r.max ? "ok" : r.got ? "" : "no-ok"}">${r.got}/${r.max}</td></tr>`).join("")}</table></div></div>`;
    window.scrollTo(0, 0);
  };
  show();
}
function feedback(p) {
  if (p >= 80) return "Cemerlang! 🌟";
  if (p >= 60) return "Bagus – ulang kaji bahagian yang salah. 👍";
  if (p >= 40) return "Boleh diperbaiki – baca semula nota & penerangan. 📖";
  return "Teruskan berusaha – ulang kaji dan cuba lagi. 💪";
}

// ---------- test builder ----------
function viewBuilder() {
  const chosen = new Set();
  app.innerHTML = `<div class="layout"><div class="card noprint" id="bp" style="margin:0">
      <h2>1. Pilih topik</h2>${topicPicker(new Set())}
      <h2 style="margin-top:16px">2. Tetapan kertas</h2>
      <label class="f">Tajuk</label><input type="text" id="title" value="${esc(COURSE.code)} ${esc(COURSE.name)} – Kertas Latihan" />
      <label class="f">Masa</label><input type="text" id="time" value="1 jam" />
      <label class="f"><input type="checkbox" id="key" checked /> Sertakan skema jawapan (halaman berasingan)</label>
      <label class="f"><input type="checkbox" id="lines" checked /> Sertakan ruang jawapan bergaris untuk MEQ</label>
    </div>
    <section><div class="card noprint">
      <div class="row spread"><h2 style="margin:0">3. Pilih soalan</h2>
        <div class="row"><input type="number" id="rn" value="10" min="1" style="width:80px"/><button class="btn ghost sm" id="rand">Pilih MCQ rawak</button>
        <button class="btn ghost sm" id="allq">Pilih semua</button><button class="btn ghost sm" id="clr">Kosongkan</button></div></div>
      <div id="qlist" class="muted" style="margin-top:12px">Pilih topik di sebelah kiri dahulu.</div>
      <div class="row spread" style="margin-top:14px"><span id="sum" class="muted"></span><button class="btn" id="gen" disabled>Jana kertas soalan</button></div>
    </div><div id="paper"></div></section></div>`;
  const bp = $("#bp");
  const pool = () => { const ts = new Set(pickedTopics(bp)); return QS.filter((q) => ts.has(q.topic)); };
  const sum = () => { const sel = QS.filter((q) => chosen.has(q.id));
    $("#sum").textContent = `${sel.filter((q) => q.type === "mcq").length} MCQ, ${sel.filter((q) => q.type === "meq").length} MEQ dipilih · ${sel.reduce((a, q) => a + marksOf(q), 0)} markah`;
    $("#gen").disabled = !sel.length; };
  const list = () => {
    const p = pool();
    $("#qlist").innerHTML = p.length ? p.map((q) => `<label class="qpick"><input type="checkbox" data-id="${q.id}" ${chosen.has(q.id) ? "checked" : ""}/>
      <span><span class="pill ${q.type}">${q.type.toUpperCase()}</span> <span class="small muted">Unit ${unitByTopic[q.topic].no} · ${esc(topicById[q.topic].title)}</span><br>${esc(q.type === "mcq" ? q.q : q.scenario)}</span></label>`).join("")
      : "Tiada soalan untuk topik yang dipilih.";
    $$("#qlist [data-id]").forEach((c) => (c.onchange = () => { c.checked ? chosen.add(c.dataset.id) : chosen.delete(c.dataset.id); sum(); }));
    sum();
  };
  bindPicker(bp, list);
  $("#rand").onclick = () => { const m = shuffle(pool().filter((q) => q.type === "mcq" && !chosen.has(q.id))).slice(0, +$("#rn").value || 0); m.forEach((q) => chosen.add(q.id)); list(); };
  $("#allq").onclick = () => { pool().forEach((q) => chosen.add(q.id)); list(); };
  $("#clr").onclick = () => { chosen.clear(); list(); };
  $("#gen").onclick = () => {
    const sel = QS.filter((q) => chosen.has(q.id)), mcq = sel.filter((q) => q.type === "mcq"), meq = sel.filter((q) => q.type === "meq");
    const total = sel.reduce((a, q) => a + marksOf(q), 0), lines = $("#lines").checked;
    $("#paper").innerHTML = `<div class="row noprint" style="margin-bottom:10px"><button class="btn" onclick="print()">Cetak / Simpan PDF</button></div>
      <div class="paper"><h1>${esc($("#title").value)}</h1><div class="sub">Masa: ${esc($("#time").value)} · Jumlah markah: ${total}</div>
      <div class="idbox">Nama: ................................................................ No. Matrik: ............................<br>Tarikh: ..................................</div>
      ${mcq.length ? `<h2>BAHAGIAN A: MCQ (${mcq.length} markah)</h2><p><i>Jawab semua soalan. Pilih SATU jawapan yang paling tepat.</i></p>
        ${mcq.map((q, k) => `<div class="pq">${k + 1}. ${esc(q.q)}<ol class="abc">${q.options.map((o) => `<li>${esc(o)}</li>`).join("")}</ol></div>`).join("")}` : ""}
      ${meq.length ? `<h2>BAHAGIAN ${mcq.length ? "B" : "A"}: MEQ (${meq.reduce((a, q) => a + marksOf(q), 0)} markah)</h2><p><i>Jawab semua soalan.</i></p>
        ${meq.map((q, k) => `<div class="pq"><b>Soalan ${k + 1}</b><br>${esc(q.scenario)}
          ${q.parts.map((p) => `<div style="margin-top:8px">${esc(p.q)} <i>(${p.marks} markah)</i></div>${lines ? '<div class="lines"></div>'.repeat(Math.max(3, p.marks * 2)) : ""}`).join("")}</div>`).join("")}` : ""}
      ${$("#key").checked ? `<div class="key"><h1>SKEMA JAWAPAN</h1>
        ${mcq.length ? `<h2>Bahagian A: MCQ</h2><table>${mcq.map((q, k) => `<tr><td style="width:40px">${k + 1}.</td><td style="width:40px"><b>${LET[q.answer]}</b></td><td>${esc(q.explain || "")}</td></tr>`).join("")}</table>` : ""}
        ${meq.length ? `<h2>Bahagian ${mcq.length ? "B" : "A"}: MEQ</h2>${meq.map((q, k) => `<div class="pq"><b>Soalan ${k + 1}</b>${q.parts.map((p) => `<div style="margin-top:6px">${esc(p.q)} <i>(${p.marks} markah)</i><ul>${p.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul></div>`).join("")}</div>`).join("")}` : ""}
      </div>` : ""}</div>`;
    $("#paper").scrollIntoView({ behavior: "smooth" });
  };
}

// ---------- progress ----------
function unitSummary(results) {
  const agg = {};
  results.forEach((r) => Object.entries(r.perTopic || {}).forEach(([t, v]) => {
    const u = unitByTopic[t]?.id; if (!u) return;
    const a = (agg[u] ||= { score: 0, total: 0 }); a.score += v.score; a.total += v.total;
  }));
  return agg;
}
async function viewProgress() {
  app.innerHTML = `<div class="narrow"><div class="card"><p class="muted">Memuatkan kemajuan…</p></div></div>`;
  let res; try { res = await myResults(); } catch (e) { app.innerHTML = `<div class="narrow card">Gagal memuatkan: ${esc(e.message)}</div>`; return; }
  const agg = unitSummary(res);
  const sc = res.reduce((a, r) => a + r.score, 0), tt = res.reduce((a, r) => a + r.total, 0);
  app.innerHTML = `<div class="narrow">
    <div class="card"><h1>Kemajuan Saya</h1><p class="muted">${fb ? "Disimpan dalam akaun anda." : "Mod tempatan: rekod disimpan dalam peranti ini sahaja."}</p>
      <div class="stats" style="color:var(--ink)"><div><b>${res.length}</b>sesi Practice</div><div><b>${pct(sc, tt)}%</b>purata keseluruhan</div></div></div>
    ${(() => { const L = G.level(); return `<div class="card levelcard">
      <div class="row spread"><div><div class="muted small">LEVEL ${L.n}</div><h2 style="margin:0">${L.icon} ${esc(L.name)}</h2></div>
        <div class="streak ${G.streak() ? "on" : ""}"><b>🔥 ${G.streak()}</b><span>hari streak</span></div></div>
      <div class="xpbar"><div style="width:${L.pct}%"></div></div>
      <div class="small muted">${G.state.xp} XP · ${Object.keys(G.state.answered).length} soalan berbeza dijawab · combo terbaik ${G.state.best}</div>
      <div class="levels">${G.LEVELS.map((l, k) => `<span class="${k < L.n ? "got" : ""}" title="${l.xp} XP">${l.icon}<small>${esc(l.name)}</small></span>`).join("")}</div></div>
    <div class="card"><h2>🏆 Lencana (${G.state.badges.length}/${G.BADGES.length})</h2><div class="badges">
      ${G.BADGES.map((b) => `<div class="badge ${G.state.badges.includes(b.id) ? "got" : ""}"><span>${b.icon}</span><b>${esc(b.name)}</b><small>${esc(b.desc)}</small></div>`).join("")}</div>
      <p class="muted small" style="margin-bottom:0">XP, level, streak & lencana disimpan dalam peranti ini.</p></div>`; })()}
    <div class="card"><h2>Ikut unit</h2>${SYL.filter((u) => agg[u.id]).length ? `<table><tr><th>Unit</th><th>Markah</th><th style="width:35%">Penguasaan</th></tr>
      ${SYL.filter((u) => agg[u.id]).map((u) => `<tr><td>Unit ${u.no}. ${esc(u.title)}</td><td>${agg[u.id].score}/${agg[u.id].total} (${pct(agg[u.id].score, agg[u.id].total)}%)</td><td><div class="bar"><div style="width:${pct(agg[u.id].score, agg[u.id].total)}%"></div></div></td></tr>`).join("")}</table>`
      : `<p class="muted">Belum ada sesi. <a href="#/practice">Mula Practice</a>.</p>`}</div>
    ${res.length ? `<div class="card"><h2>Sejarah sesi</h2><div class="tablewrap"><table><tr><th>Tarikh</th><th>Topik</th><th>Jenis</th><th>Markah</th></tr>
      ${res.slice(0, 50).map((r) => `<tr><td>${fmtDate(r.at)}</td><td class="small">${(r.topics || []).map((t) => esc(topicById[t]?.title || t)).join(", ")}</td><td>${esc((r.type || "").toUpperCase())}</td><td>${r.score}/${r.total} (${pct(r.score, r.total)}%)</td></tr>`).join("")}</table></div></div>` : ""}
  </div>`;
}

// ---------- teacher dashboard ----------
async function viewTeacher() {
  if (!fb) { app.innerHTML = `<div class="narrow card"><h1>Dashboard Pensyarah</h1><p>Dashboard memerlukan Firebase. Isi <code>firebase</code> dalam <code>config.js</code> dahulu.</p></div>`; return; }
  if (!isTeacher()) { app.innerHTML = `<div class="narrow card">Halaman ini untuk pensyarah sahaja.</div>`; return; }
  app.innerHTML = `<div class="card"><p class="muted">Memuatkan keputusan pelajar…</p></div>`;
  let res; try { res = await allResults(); } catch (e) { app.innerHTML = `<div class="card">Gagal memuatkan: ${esc(e.message)}<br><span class="muted small">Pastikan firestore.rules sudah diterbitkan dengan e-mel pensyarah.</span></div>`; return; }
  const students = {};
  res.forEach((r) => { const s = (students[r.uid] ||= { name: r.name, email: r.email, n: 0, score: 0, total: 0, last: 0 }); s.n++; s.score += r.score; s.total += r.total; s.last = Math.max(s.last, r.at); });
  const agg = unitSummary(res);
  const draw = (filter = "") => {
    const f = filter.toLowerCase(), rows = res.filter((r) => !f || (r.name + " " + r.email).toLowerCase().includes(f));
    $("#tres").innerHTML = rows.slice(0, 300).map((r) => `<tr><td>${fmtDate(r.at)}</td><td>${esc(r.name)}<div class="small muted">${esc(r.email)}</div></td>
      <td class="small">${(r.topics || []).map((t) => esc(topicById[t]?.title || t)).join(", ")}</td><td>${esc((r.type || "").toUpperCase())}</td><td>${r.score}/${r.total} (${pct(r.score, r.total)}%)</td></tr>`).join("");
  };
  app.innerHTML = `
    <div class="card"><div class="row spread"><div><h1>Dashboard Pensyarah</h1><p class="muted" style="margin:0">${Object.keys(students).length} pelajar · ${res.length} sesi Practice</p></div>
      <button class="btn" id="csv">Muat turun CSV (Excel)</button></div></div>
    <div class="card"><h2>Purata kelas ikut unit</h2>${SYL.filter((u) => agg[u.id]).length ? `<table><tr><th>Unit</th><th>Purata</th><th style="width:35%"></th></tr>
      ${SYL.filter((u) => agg[u.id]).map((u) => `<tr><td>Unit ${u.no}. ${esc(u.title)}</td><td>${pct(agg[u.id].score, agg[u.id].total)}%</td><td><div class="bar"><div style="width:${pct(agg[u.id].score, agg[u.id].total)}%"></div></div></td></tr>`).join("")}</table>` : `<p class="muted">Belum ada data.</p>`}</div>
    <div class="card"><h2>Pelajar</h2><div class="tablewrap"><table><tr><th>Nama</th><th>Sesi</th><th>Purata</th><th>Terakhir aktif</th></tr>
      ${Object.values(students).sort((a, b) => a.name.localeCompare(b.name)).map((s) => `<tr><td>${esc(s.name)}<div class="small muted">${esc(s.email)}</div></td><td>${s.n}</td><td>${pct(s.score, s.total)}%</td><td>${fmtDate(s.last)}</td></tr>`).join("")}</table></div></div>
    <div class="card"><div class="row spread"><h2 style="margin:0">Semua sesi</h2><input type="text" id="flt" placeholder="Cari nama / e-mel…" style="max-width:260px"/></div>
      <div class="tablewrap"><table><thead><tr><th>Tarikh</th><th>Pelajar</th><th>Topik</th><th>Jenis</th><th>Markah</th></tr></thead><tbody id="tres"></tbody></table></div></div>`;
  draw(); $("#flt").oninput = (e) => draw(e.target.value);
  $("#csv").onclick = () => {
    const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const lines = [["Tarikh", "Nama", "Email", "Jenis", "Topik", "Markah", "Jumlah", "Peratus"].join(",")].concat(
      res.map((r) => [new Date(r.at).toISOString(), r.name, r.email, r.type, (r.topics || []).map((t) => topicById[t]?.title || t).join("; "), r.score, r.total, pct(r.score, r.total)].map(q).join(",")));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["﻿" + lines.join("\n")], { type: "text/csv" }));
    a.download = `DNPN4222-keputusan-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
  };
}

// ---------- boot ----------
if (cloudOn) initCloud().catch((e) => { app.innerHTML = `<div class="narrow card">Gagal sambung ke Firebase: ${esc(e.message)}</div>`; });
else route();

(() => {
  const SETS = window.QUIZ_SETS || [];
  const app = document.getElementById("app");
  const LETTERS = "ABCDE";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

  const store = {
    get name() { return localStorage.getItem("dnpn_name") || ""; },
    set name(v) { localStorage.setItem("dnpn_name", v); },
    history() { try { return JSON.parse(localStorage.getItem("dnpn_hist") || "[]"); } catch { return []; } },
    add(rec) { const h = store.history(); h.unshift(rec); localStorage.setItem("dnpn_hist", JSON.stringify(h.slice(0, 30))); },
  };

  function setWho() { document.getElementById("who").textContent = store.name ? "👤 " + store.name : ""; }
  document.getElementById("homeLink").onclick = (e) => { e.preventDefault(); home(); };

  // ---------------- HOME ----------------
  function home() {
    setWho();
    const hist = store.history();
    app.innerHTML = `
      <div class="card">
        <h1>Latih Tubi MCQ & MEQ</h1>
        <p class="muted">Jawab soalan, semak jawapan serta-merta dan baca penerangan untuk tambah kefahaman.</p>
        <label for="nm">Nama pelajar</label>
        <input id="nm" type="text" placeholder="Contoh: Nur Aisyah binti Ali" value="${esc(store.name)}" />
      </div>
      <h2>Pilih topik</h2>
      ${SETS.map((s, i) => `
        <div class="card topic" data-i="${i}">
          <h2>${esc(s.title)}</h2>
          <div class="muted">${esc(s.description || "")}</div>
          <div class="pills">
            <span class="pill">${(s.mcq || []).length} MCQ</span>
            <span class="pill">${(s.meq || []).length} MEQ</span>
          </div>
        </div>`).join("")}
      ${hist.length ? `
        <div class="card"><h2>Rekod latihan saya (peranti ini)</h2>
          <table><tr><th>Tarikh</th><th>Topik</th><th>Jenis</th><th>Markah</th></tr>
          ${hist.slice(0, 10).map((h) => `<tr><td>${esc(new Date(h.at).toLocaleString("ms-MY"))}</td><td>${esc(h.topic)}</td><td>${esc(h.type)}</td><td>${h.score}/${h.total} (${pct(h.score, h.total)}%)</td></tr>`).join("")}
          </table></div>` : ""}`;
    const nm = document.getElementById("nm");
    nm.oninput = () => { store.name = nm.value.trim(); setWho(); };
    app.querySelectorAll(".topic").forEach((el) => (el.onclick = () => {
      if (!store.name) { nm.focus(); nm.style.borderColor = "var(--bad)"; nm.placeholder = "Sila isi nama dahulu"; return; }
      chooseMode(SETS[+el.dataset.i]);
    }));
  }

  function chooseMode(set) {
    app.innerHTML = `
      <div class="card">
        <div class="muted">Topik</div><h1>${esc(set.title)}</h1>
        <p class="muted">${esc(set.description || "")}</p>
        <div class="row">
          <button class="btn" id="m1" ${set.mcq?.length ? "" : "disabled"}>Mula MCQ (${set.mcq?.length || 0})</button>
          <button class="btn" id="m2" ${set.meq?.length ? "" : "disabled"}>Mula MEQ (${set.meq?.length || 0})</button>
          <button class="btn ghost" id="bk">← Kembali</button>
        </div>
      </div>
      <div class="card muted"><b>MCQ</b>: pilih satu jawapan, terus dapat maklum balas & penerangan.<br>
      <b>MEQ</b>: tulis jawapan anda dahulu, kemudian buka skema jawapan dan tanda isi yang anda tulis untuk dapat markah.</div>`;
    document.getElementById("m1").onclick = () => runMCQ(set);
    document.getElementById("m2").onclick = () => runMEQ(set);
    document.getElementById("bk").onclick = home;
  }

  // ---------------- MCQ ----------------
  function runMCQ(set) {
    const qs = shuffle(set.mcq).map((q) => {
      const order = shuffle(q.options.map((_, i) => i));
      return { ...q, order };
    });
    const picks = [];
    let i = 0;

    function show() {
      const q = qs[i];
      const answered = picks[i] !== undefined;
      app.innerHTML = `
        <div class="card">
          <div class="row spread"><span class="muted">${esc(set.title)} · MCQ</span><span class="muted">Soalan ${i + 1} / ${qs.length}</span></div>
          <div class="progress"><div style="width:${pct(i + (answered ? 1 : 0), qs.length)}%"></div></div>
          <h2>${esc(q.q)}</h2>
          ${q.order.map((oi, k) => {
            let cls = "";
            if (answered) { if (oi === q.answer) cls = "correct"; else if (oi === picks[i]) cls = "wrong"; }
            return `<button class="opt ${cls}" data-oi="${oi}" ${answered ? "disabled" : ""}><b>${LETTERS[k]}.</b><span>${esc(q.options[oi])}</span></button>`;
          }).join("")}
          ${answered ? `
            <div class="explain ${picks[i] === q.answer ? "good" : "bad"}">
              <b>${picks[i] === q.answer ? "✅ Betul!" : "❌ Kurang tepat."}</b>
              Jawapan: <b>${LETTERS[q.order.indexOf(q.answer)]}. ${esc(q.options[q.answer])}</b>
              ${q.explain ? `<div style="margin-top:6px">${esc(q.explain)}</div>` : ""}
            </div>
            <div class="row"><button class="btn" id="nx">${i + 1 < qs.length ? "Soalan seterusnya →" : "Lihat keputusan"}</button></div>` : ""}
        </div>`;
      app.querySelectorAll(".opt").forEach((b) => (b.onclick = () => { picks[i] = +b.dataset.oi; show(); }));
      const nx = document.getElementById("nx");
      if (nx) nx.onclick = () => { if (++i < qs.length) show(); else result(); };
      window.scrollTo(0, 0);
    }

    function result() {
      const score = qs.filter((q, k) => picks[k] === q.answer).length;
      store.add({ at: Date.now(), topic: set.title, type: "MCQ", score, total: qs.length });
      app.innerHTML = `
        <div class="card">
          <div class="muted">${esc(store.name)} · ${esc(set.title)} · MCQ · ${esc(new Date().toLocaleString("ms-MY"))}</div>
          <div class="big">${score} / ${qs.length}</div>
          <div>${pct(score, qs.length)}% – ${feedback(pct(score, qs.length))}</div>
          <div class="row noprint" style="margin-top:14px">
            <button class="btn" id="again">Cuba lagi</button>
            <button class="btn ghost" id="pr">Cetak / Simpan PDF</button>
            <button class="btn ghost" id="hm">Menu utama</button>
          </div>
        </div>
        <div class="card"><h2>Semakan jawapan</h2>
          <table><tr><th>#</th><th>Soalan</th><th>Jawapan anda</th><th></th></tr>
          ${qs.map((q, k) => `<tr><td>${k + 1}</td><td>${esc(q.q)}<div class="muted" style="font-size:13px">Betul: ${esc(q.options[q.answer])}</div></td>
            <td>${esc(q.options[picks[k]])}</td><td>${picks[k] === q.answer ? '<span class="tag-ok">✓</span>' : '<span class="tag-bad">✗</span>'}</td></tr>`).join("")}
          </table></div>`;
      bindResult(() => runMCQ(set));
    }
    show();
  }

  // ---------------- MEQ ----------------
  function runMEQ(set) {
    const cases = set.meq;
    const state = cases.map((c) => c.parts.map(() => ({ text: "", open: false, ticks: [] })));
    let i = 0;

    function show() {
      const c = cases[i];
      app.innerHTML = `
        <div class="card">
          <div class="row spread"><span class="muted">${esc(set.title)} · MEQ</span><span class="muted">Kes ${i + 1} / ${cases.length}</span></div>
          <div class="progress"><div style="width:${pct(i, cases.length)}%"></div></div>
          <div class="scenario"><b>Senario:</b> ${esc(c.scenario)}</div>
          ${c.parts.map((p, k) => {
            const s = state[i][k];
            const got = Math.min(s.ticks.length, p.marks);
            return `
            <div class="part" data-k="${k}">
              <label>${esc(p.q)} <span class="marks">(${p.marks} markah)</span></label>
              <textarea data-k="${k}" placeholder="Tulis jawapan anda di sini..." ${s.open ? "readonly" : ""}>${esc(s.text)}</textarea>
              ${s.open ? `
                <div class="scheme">
                  <b>Skema jawapan</b> <span class="muted">– tanda isi yang ADA dalam jawapan anda (maks ${p.marks} markah)</span>
                  ${p.points.map((pt, j) => `<label><input type="checkbox" data-k="${k}" data-j="${j}" ${s.ticks.includes(j) ? "checked" : ""}/> <span>${esc(pt)}</span></label>`).join("")}
                  <div style="margin-top:6px"><b>Markah: <span id="got${k}">${got}</span> / ${p.marks}</b></div>
                </div>` : `<div class="row" style="margin-top:8px"><button class="btn ghost" data-open="${k}">Semak dengan skema</button></div>`}
            </div>`;
          }).join("")}
          <div class="row"><button class="btn" id="nx">${i + 1 < cases.length ? "Kes seterusnya →" : "Lihat keputusan"}</button></div>
        </div>`;

      app.querySelectorAll("textarea").forEach((t) => (t.oninput = () => (state[i][+t.dataset.k].text = t.value)));
      app.querySelectorAll("[data-open]").forEach((b) => (b.onclick = () => {
        const k = +b.dataset.open;
        if (!state[i][k].text.trim() && !confirm("Anda belum tulis jawapan. Buka skema juga?")) return;
        state[i][k].open = true; show();
      }));
      app.querySelectorAll(".scheme input").forEach((cb) => (cb.onchange = () => {
        const s = state[i][+cb.dataset.k], j = +cb.dataset.j;
        s.ticks = cb.checked ? [...s.ticks, j] : s.ticks.filter((x) => x !== j);
        document.getElementById("got" + cb.dataset.k).textContent = Math.min(s.ticks.length, c.parts[+cb.dataset.k].marks);
      }));
      document.getElementById("nx").onclick = () => {
        if (state[i].some((s) => !s.open) && !confirm("Ada bahagian yang belum disemak dengan skema (markah 0). Teruskan?")) return;
        if (++i < cases.length) show(); else result();
      };
      window.scrollTo(0, 0);
    }

    function result() {
      let score = 0, total = 0;
      const rows = [];
      cases.forEach((c, ci) => c.parts.forEach((p, k) => {
        const g = Math.min(state[ci][k].ticks.length, p.marks);
        score += g; total += p.marks;
        rows.push({ ci, p, g, text: state[ci][k].text });
      }));
      store.add({ at: Date.now(), topic: set.title, type: "MEQ", score, total });
      app.innerHTML = `
        <div class="card">
          <div class="muted">${esc(store.name)} · ${esc(set.title)} · MEQ · ${esc(new Date().toLocaleString("ms-MY"))}</div>
          <div class="big">${score} / ${total}</div>
          <div>${pct(score, total)}% – ${feedback(pct(score, total))}</div>
          <div class="row noprint" style="margin-top:14px">
            <button class="btn" id="again">Cuba lagi</button>
            <button class="btn ghost" id="pr">Cetak / Simpan PDF</button>
            <button class="btn ghost" id="hm">Menu utama</button>
          </div>
        </div>
        <div class="card"><h2>Jawapan saya</h2>
          ${rows.map((r) => `<div class="part"><b>Kes ${r.ci + 1} – ${esc(r.p.q)}</b> <span class="marks">(${r.g}/${r.p.marks})</span>
            <div style="white-space:pre-wrap;border-left:3px solid var(--line);padding-left:10px;margin-top:4px">${esc(r.text) || '<span class="muted">(tiada jawapan)</span>'}</div></div>`).join("")}
        </div>`;
      bindResult(() => runMEQ(set));
    }
    show();
  }

  function feedback(p) {
    if (p >= 80) return "Cemerlang! 🌟";
    if (p >= 60) return "Bagus, ulang kaji bahagian yang salah. 👍";
    if (p >= 40) return "Boleh diperbaiki – baca semula nota & penerangan. 📖";
    return "Teruskan berusaha – cuba lagi selepas ulang kaji. 💪";
  }
  function bindResult(again) {
    document.getElementById("again").onclick = again;
    document.getElementById("pr").onclick = () => window.print();
    document.getElementById("hm").onclick = home;
    window.scrollTo(0, 0);
  }

  home();
})();

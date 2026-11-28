// Ilustrasi SVG asli untuk laman (ikon unit + grafik hero)
const S = (body, bg) => `<svg viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="96" height="96" rx="24" fill="${bg}"/>${body}</svg>`;

window.ART = {
  colors: {
    u1: "#7c5cff", u2: "#ff7a59", u3: "#00a6a6", u4: "#3d7eff", u5: "#1fa2ff", u6: "#f59e0b",
    u7: "#ec4899", u8: "#ef4444", u9: "#10b981", u10: "#8b5cf6", u11: "#64748b",
  },
  unit: {
    // Growth & development: three figures growing taller
    u1: S(`<g fill="#fff"><circle cx="24" cy="56" r="6"/><rect x="18" y="63" width="12" height="15" rx="5"/>
      <circle cx="46" cy="44" r="7"/><rect x="39" y="52" width="14" height="26" rx="6"/>
      <circle cx="71" cy="30" r="8"/><rect x="63" y="39" width="16" height="39" rx="7"/></g>
      <path d="M16 22 l10-6 10 6" stroke="#ffe066" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, "#7c5cff"),
    // Hospitalisation: teddy bear with plaster
    u2: S(`<g fill="#fff"><circle cx="34" cy="30" r="9"/><circle cx="62" cy="30" r="9"/><circle cx="48" cy="44" r="20"/><ellipse cx="48" cy="74" rx="18" ry="14"/></g>
      <g fill="#ff7a59"><circle cx="41" cy="41" r="2.5"/><circle cx="55" cy="41" r="2.5"/><ellipse cx="48" cy="50" rx="4" ry="3"/></g>
      <rect x="56" y="64" width="16" height="7" rx="3" fill="#ffd8cc" transform="rotate(-30 64 67)"/>
      <path d="M44 56 q4 4 8 0" stroke="#ff7a59" stroke-width="2.5" fill="none" stroke-linecap="round"/>`, "#ff7a59"),
    // Medication: syringe + bottle
    u3: S(`<g transform="rotate(-40 48 48)"><rect x="40" y="18" width="16" height="44" rx="3" fill="#fff"/><rect x="43" y="34" width="10" height="25" fill="#7ff0e6"/>
      <rect x="46" y="8" width="4" height="10" fill="#fff"/><rect x="38" y="6" width="20" height="4" rx="2" fill="#fff"/><path d="M48 62 v16" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>
      <rect x="62" y="56" width="20" height="26" rx="5" fill="#fff"/><rect x="65" y="50" width="14" height="7" rx="2" fill="#d6fffb"/><path d="M68 69 h8 M72 65 v8" stroke="#00a6a6" stroke-width="3" stroke-linecap="round"/>`, "#00a6a6"),
    // Procedures: clipboard checklist
    u4: S(`<rect x="24" y="18" width="48" height="62" rx="8" fill="#fff"/><rect x="36" y="13" width="24" height="10" rx="4" fill="#bcd3ff"/>
      <g stroke="#3d7eff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M32 38 l4 4 7-8"/><path d="M32 54 l4 4 7-8"/></g>
      <g stroke="#bcd3ff" stroke-width="4" stroke-linecap="round"><path d="M50 39 h14"/><path d="M50 55 h14"/><path d="M34 70 h30"/></g>`, "#3d7eff"),
    // Fluids: IV bag with drop
    u5: S(`<path d="M48 8 v8" stroke="#fff" stroke-width="3"/><rect x="30" y="16" width="36" height="44" rx="10" fill="#fff"/><rect x="34" y="34" width="28" height="22" rx="6" fill="#bfe7ff"/>
      <path d="M40 24 h16 M40 29 h10" stroke="#1fa2ff" stroke-width="2.5" stroke-linecap="round"/><path d="M48 60 v10" stroke="#fff" stroke-width="3"/>
      <path d="M48 72 c5 7 7 10 7 13 a7 7 0 0 1-14 0 c0-3 2-6 7-13z" fill="#e6f6ff"/>`, "#1fa2ff"),
    // Nutrition: bottle + apple
    u6: S(`<rect x="20" y="30" width="22" height="48" rx="8" fill="#fff"/><path d="M24 30 q7-16 14 0z" fill="#ffe8b3"/><path d="M24 46 h8 M24 56 h8 M24 66 h8" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M66 40 c-12-6-20 4-18 16 2 14 10 22 18 18 8 4 16-4 18-18 2-12-6-22-18-16z" fill="#fff"/><path d="M66 40 q2-10 10-12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="74" cy="31" rx="6" ry="3" fill="#ffe8b3" transform="rotate(-25 74 31)"/>`, "#f59e0b"),
    // Neonatal: swaddled baby with sun (warmth)
    u7: S(`<circle cx="70" cy="24" r="9" fill="#ffe066"/><g stroke="#ffe066" stroke-width="3" stroke-linecap="round"><path d="M70 8 v4 M86 24 h-4 M81 13 l-3 3 M59 13 l3 3"/></g>
      <path d="M22 58 q0-22 26-22 q26 0 26 22 q0 22-26 22 q-26 0-26-22z" fill="#fff"/><circle cx="40" cy="52" r="12" fill="#ffe0ec"/>
      <path d="M28 46 q12-14 24 0" fill="#ffd1e3"/><circle cx="36" cy="53" r="1.8" fill="#ec4899"/><circle cx="44" cy="53" r="1.8" fill="#ec4899"/>
      <path d="M50 66 q12 6 22-4" stroke="#ffd1e3" stroke-width="3" fill="none"/>`, "#ec4899"),
    // Medical: thermometer + virus
    u8: S(`<g transform="rotate(35 40 48)"><rect x="34" y="14" width="12" height="50" rx="6" fill="#fff"/><circle cx="40" cy="70" r="10" fill="#fff"/><rect x="38" y="34" width="4" height="34" fill="#ff9b9b"/><circle cx="40" cy="70" r="6" fill="#ff9b9b"/></g>
      <circle cx="68" cy="62" r="12" fill="#fff"/><g stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M68 44 v-4 M68 80 v4 M50 62 h-4 M86 62 h4 M55 49 l-3-3 M81 75 l3 3 M81 49 l3-3 M55 75 l-3 3"/></g>
      <g fill="#ef4444"><circle cx="64" cy="59" r="2.5"/><circle cx="72" cy="66" r="2.5"/></g>`, "#ef4444"),
    // Surgical: plaster cross + scalpel
    u9: S(`<g transform="rotate(45 48 48)"><rect x="18" y="38" width="60" height="20" rx="10" fill="#fff"/><rect x="38" y="38" width="20" height="20" fill="#c9f5e5"/>
      <g fill="#10b981"><circle cx="44" cy="44" r="1.6"/><circle cx="52" cy="44" r="1.6"/><circle cx="44" cy="52" r="1.6"/><circle cx="52" cy="52" r="1.6"/></g></g>
      <g transform="rotate(-45 48 48)"><rect x="18" y="44" width="34" height="8" rx="4" fill="#e6fff6" opacity=".9"/></g>`, "#10b981"),
    // Neonatal procedures: phototherapy lamp over cot
    u10: S(`<rect x="20" y="16" width="56" height="12" rx="6" fill="#fff"/><g fill="#c4b5fd"><rect x="26" y="20" width="10" height="4" rx="2"/><rect x="43" y="20" width="10" height="4" rx="2"/><rect x="60" y="20" width="10" height="4" rx="2"/></g>
      <g stroke="#e9e3ff" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 5"><path d="M32 32 v18 M48 32 v18 M64 32 v18"/></g>
      <path d="M18 56 h60 v16 a8 8 0 0 1-8 8 h-44 a8 8 0 0 1-8-8z" fill="#fff"/><circle cx="36" cy="58" r="7" fill="#ffe0ec"/><rect x="31" y="55" width="10" height="3" rx="1.5" fill="#8b5cf6"/>
      <rect x="42" y="56" width="22" height="8" rx="4" fill="#ffe0ec"/>`, "#8b5cf6"),
    // Palliative: heart in hands
    u11: S(`<path d="M48 64 c-18-12-24-20-24-30 a12 12 0 0 1 24-4 a12 12 0 0 1 24 4 c0 10-6 18-24 30z" fill="#fff"/>
      <path d="M12 66 q10 0 18 8 q8 8 18 8 q10 0 18-8 q8-8 18-8" stroke="#cbd5e1" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M48 40 v12 M42 46 h12" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>`, "#64748b"),
  },
  // Hero: nurse with tablet + floating icons
  hero: `<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="170" cy="130" r="100" fill="#ffffff22"/><circle cx="170" cy="130" r="70" fill="#ffffff22"/>
    <g transform="translate(120 46)">
      <path d="M10 194 q0-60 50-60 q50 0 50 60z" fill="#ffffff"/>
      <path d="M44 134 l16 22 16-22" fill="#d7f3f3"/>
      <rect x="51" y="112" width="18" height="24" rx="6" fill="#f2c9a5"/>
      <circle cx="60" cy="82" r="34" fill="#f2c9a5"/>
      <path d="M24 78 q2-40 36-40 q34 0 36 40 q-10-22-36-22 q-26 0-36 22z" fill="#2d2a4a"/>
      <path d="M30 52 q30-26 60 0 l-4 10 q-26-18-52 0z" fill="#fff"/><path d="M56 46 h8 M60 42 v8" stroke="#ef4444" stroke-width="3"/>
      <circle cx="48" cy="86" r="3.5" fill="#2d2a4a"/><circle cx="72" cy="86" r="3.5" fill="#2d2a4a"/><path d="M52 100 q8 7 16 0" stroke="#c0605a" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="42" cy="96" r="4" fill="#f7a8a0" opacity=".7"/><circle cx="78" cy="96" r="4" fill="#f7a8a0" opacity=".7"/>
      <rect x="70" y="150" width="44" height="34" rx="6" fill="#2d2a4a" transform="rotate(-12 92 167)"/><rect x="75" y="155" width="34" height="22" rx="3" fill="#7ff0e6" transform="rotate(-12 92 167)"/>
      <path d="M30 160 q-6 20 6 30" stroke="#d7f3f3" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="38" cy="192" r="6" fill="none" stroke="#d7f3f3" stroke-width="4"/>
    </g>
    <g font-family="system-ui,sans-serif" font-weight="800">
      <g transform="translate(26 40) rotate(-8)"><rect width="74" height="40" rx="12" fill="#fff"/><text x="37" y="27" text-anchor="middle" font-size="18" fill="#0e7c86">MCQ</text></g>
      <g transform="translate(228 30) rotate(8)"><rect width="74" height="40" rx="12" fill="#ffe066"/><text x="37" y="27" text-anchor="middle" font-size="18" fill="#7a4d00">MEQ</text></g>
      <g transform="translate(30 150)"><circle r="20" cx="20" cy="20" fill="#fff"/><path d="M11 21 l6 6 13-13" stroke="#10b981" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
      <g transform="translate(262 150)"><circle r="20" cx="20" cy="20" fill="#ff7a59"/><text x="20" y="28" text-anchor="middle" font-size="22">🔥</text></g>
    </g></svg>`,
};

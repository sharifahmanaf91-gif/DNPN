import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CAPTIONS,
  FPS,
  INTRO_COLOR,
  MARKER,
  MODES,
  Mode,
  RECAP_COLOR,
} from "./data";

const s = (sec: number) => Math.round(sec * FPS);
const FONT = '"Segoe UI", "Arial Rounded MT Bold", Arial, sans-serif';
const EMOJI = '"Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif';
const BG = "#0E1A2B";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// ---------- small building blocks ----------

const usePop = (delay = 0, damping = 12) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping, stiffness: 140 } });
};

/** Yellow marker that sweeps across a term (highlight term). */
const Marker: React.FC<{ children: React.ReactNode; at: number; color?: string; textColor?: string }> = ({
  children,
  at,
  color = MARKER,
  textColor = "#111",
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 10], [0, 100], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <span
      style={{
        backgroundImage: `linear-gradient(${color}, ${color})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: `${p}% 100%`,
        backgroundPosition: "0 0",
        color: p > 40 ? textColor : "inherit",
        padding: "0 10px",
        borderRadius: 10,
        boxDecorationBreak: "clone",
        WebkitBoxDecorationBreak: "clone",
      }}
    >
      {children}
    </span>
  );
};

const Emoji: React.FC<{ children: string; size: number; style?: React.CSSProperties }> = ({ children, size, style }) => (
  <span style={{ fontFamily: EMOJI, fontSize: size, lineHeight: 1, ...style }}>{children}</span>
);

// ---------- background ----------

const sectionColor = (t: number) => {
  const m = MODES.find((x) => t >= x.from && t < x.to);
  if (m) return m.color;
  return t < MODES[0].from ? INTRO_COLOR : RECAP_COLOR;
};

const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const color = sectionColor(t);
  const blobs = [0, 1, 2, 3, 4];
  return (
    <AbsoluteFill style={{ backgroundColor: BG, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 38%, ${color}55 0%, ${color}11 45%, transparent 70%)`,
        }}
      />
      {blobs.map((i) => {
        const x = 540 + Math.sin(frame / (60 + i * 13) + i * 2) * 420;
        const y = 960 + Math.cos(frame / (75 + i * 9) + i) * 760;
        const r = 120 + i * 40;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - r,
              top: y - r,
              width: r * 2,
              height: r * 2,
              borderRadius: "50%",
              background: color,
              opacity: 0.08,
              filter: "blur(40px)",
            }}
          />
        );
      })}
      {/* subtle grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.035) 2px, transparent 2px)",
          backgroundSize: "90px 90px",
        }}
      />
    </AbsoluteFill>
  );
};

// ---------- top bar: brand + progress ----------

const TopBar: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const enter = interpolate(frame, [0, 15], [-140, 0], { ...clamp, easing: Easing.out(Easing.back(1.5)) });
  return (
    <div style={{ position: "absolute", top: 70 + 0, left: 60, right: 60, transform: `translateY(${enter}px)` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "white", fontFamily: FONT }}>
        <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: 2, opacity: 0.9 }}>
          DNPN 4222 · <span style={{ color: MARKER }}>Paediatric Nursing</span>
        </div>
        <div style={{ fontSize: 30, fontWeight: 700, opacity: 0.7 }}>Termoregulasi Neonat</div>
      </div>
      <div style={{ display: "flex", gap: 14, marginTop: 26 }}>
        {MODES.map((m) => {
          const fill = interpolate(t, [m.from, m.to], [0, 100], clamp);
          const active = t >= m.from && t < m.to;
          return (
            <div key={m.n} style={{ flex: 1 }}>
              <div style={{ height: 14, borderRadius: 7, background: "rgba(255,255,255,0.15)", overflow: "hidden" }}>
                <div style={{ width: `${fill}%`, height: "100%", background: m.color }} />
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: FONT,
                  fontSize: 24,
                  fontWeight: 800,
                  textAlign: "center",
                  color: active ? m.color : "rgba(255,255,255,0.45)",
                  transform: `scale(${active ? 1.12 : 1})`,
                }}
              >
                {m.n}. {m.name.slice(0, 4)}…
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ---------- captions with highlighted terms ----------

const CaptionLine: React.FC<{ text: string; hl: string[]; color: string }> = ({ text, hl, color }) => {
  const frame = useCurrentFrame();
  const pop = usePop(0, 14);
  // split text into plain + highlighted parts
  const parts: { str: string; hi: boolean }[] = [];
  let rest = text;
  while (rest.length) {
    let best = -1;
    let term = "";
    for (const h of hl) {
      const i = rest.toLowerCase().indexOf(h.toLowerCase());
      if (i >= 0 && (best < 0 || i < best)) {
        best = i;
        term = rest.slice(i, i + h.length);
      }
    }
    if (best < 0) {
      parts.push({ str: rest, hi: false });
      break;
    }
    if (best > 0) parts.push({ str: rest.slice(0, best), hi: false });
    parts.push({ str: term, hi: true });
    rest = rest.slice(best + term.length);
  }
  let hiIndex = 0;
  return (
    <div
      style={{
        opacity: interpolate(frame, [0, 6], [0, 1], clamp),
        transform: `translateY(${(1 - pop) * 40}px)`,
        background: "rgba(8,14,24,0.78)",
        border: `4px solid ${color}`,
        borderRadius: 34,
        padding: "30px 40px",
        color: "white",
        fontFamily: FONT,
        fontSize: 50,
        fontWeight: 700,
        lineHeight: 1.35,
        textAlign: "center",
        boxShadow: `0 20px 60px rgba(0,0,0,0.45), 0 0 0 10px ${color}22`,
      }}
    >
      {parts.map((p, i) =>
        p.hi ? (
          <Marker key={i} at={4 + 6 * hiIndex++}>
            {p.str}
          </Marker>
        ) : (
          <span key={i}>{p.str}</span>
        ),
      )}
    </div>
  );
};

const Captions: React.FC = () => (
  <>
    {CAPTIONS.map((c, i) => (
      <Sequence key={i} from={s(c.from)} durationInFrames={s(c.to) - s(c.from)} layout="none">
        <div style={{ position: "absolute", left: 60, right: 60, bottom: 130 }}>
          <CaptionLine text={c.text} hl={c.hl} color={sectionColor(c.from + 0.01)} />
        </div>
      </Sequence>
    ))}
  </>
);

// ---------- scene: intro ----------

const Snow: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      {new Array(14).fill(0).map((_, i) => {
        const x = (i * 137) % 1000 + 40;
        const y = ((frame * (3 + (i % 4)) + i * 210) % 1500) + 200;
        return (
          <Emoji key={i} size={40 + (i % 3) * 18} style={{ position: "absolute", left: x, top: y, opacity: 0.55, transform: `rotate(${frame * 2 + i * 40}deg)` }}>
            ❄️
          </Emoji>
        );
      })}
    </>
  );
};

const Chip: React.FC<{ at: number; icon: string; text: string; color: string }> = ({ at, icon, text, color }) => {
  const p = usePop(at, 10);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        background: "rgba(255,255,255,0.1)",
        border: `3px solid ${color}`,
        borderRadius: 999,
        padding: "18px 36px",
        transform: `scale(${p})`,
        opacity: p,
        color: "white",
        fontFamily: FONT,
        fontSize: 46,
        fontWeight: 800,
      }}
    >
      <Emoji size={50}>{icon}</Emoji>
      {text}
    </div>
  );
};

const IntroHook: React.FC = () => {
  const frame = useCurrentFrame();
  const babyPop = usePop(0, 8);
  const shiver = Math.sin(frame * 1.6) * 4;
  const title = usePop(8, 11);
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 330 }}>
      <Snow />
      <div style={{ transform: `scale(${babyPop}) rotate(${shiver}deg)` }}>
        <div
          style={{
            width: 360,
            height: 360,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${INTRO_COLOR}66, ${INTRO_COLOR}11 70%)`,
            border: `6px solid ${INTRO_COLOR}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Emoji size={220}>👶</Emoji>
        </div>
      </div>
      <div
        style={{
          marginTop: 50,
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 104,
          color: "white",
          textAlign: "center",
          lineHeight: 1.1,
          transform: `scale(${title})`,
          textShadow: "0 8px 30px rgba(0,0,0,0.5)",
        }}
      >
        Baby baru lahir
        <br />
        cepat <Marker at={22} color={INTRO_COLOR}>SEJUK!</Marker>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, marginTop: 60 }}>
        <Chip at={s(2.3)} icon="🫧" text="Kulit nipis" color={INTRO_COLOR} />
        <Chip at={s(3.4)} icon="🧈" text="Lemak bawah kulit sikit" color={INTRO_COLOR} />
      </div>
    </AbsoluteFill>
  );
};

const FourWays: React.FC = () => {
  const head = usePop(0, 10);
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 330 }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, color: "white", textAlign: "center", transform: `scale(${head})` }}>
        <div style={{ fontSize: 60, opacity: 0.85 }}>Haba badan hilang melalui</div>
        <div style={{ fontSize: 150, lineHeight: 1.05, marginTop: 10 }}>
          <Marker at={8}>4 CARA</Marker>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 34, marginTop: 70, width: 900 }}>
        {MODES.map((m, i) => {
          const p = spring({ frame: frame - 14 - i * 7, fps: FPS, config: { damping: 11 } });
          return (
            <div
              key={m.n}
              style={{
                background: `${m.color}22`,
                border: `5px solid ${m.color}`,
                borderRadius: 36,
                padding: "34px 20px",
                textAlign: "center",
                transform: `scale(${p}) rotate(${(1 - p) * (i % 2 ? 12 : -12)}deg)`,
                opacity: p,
              }}
            >
              <Emoji size={110}>{m.icon}</Emoji>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 44, color: m.color, marginTop: 16 }}>{m.name}</div>
              <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 32, color: "white", opacity: 0.8 }}>{m.malay}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- scene: one heat-loss mode ----------

const ModeScene: React.FC<{ m: Mode }> = ({ m }) => {
  const frame = useCurrentFrame();
  const badge = usePop(10, 9);
  const title = usePop(16, 12);
  const def = usePop(26, 14);
  const pulse = 1 + Math.sin(frame / 6) * 0.04;
  const tipsTop = 1010;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 300 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        <div
          style={{
            width: 250,
            height: 250,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${m.color}88, ${m.color}22 70%)`,
            border: `6px solid ${m.color}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${badge * pulse})`,
            boxShadow: `0 0 80px ${m.color}66`,
          }}
        >
          <Emoji size={140}>{m.icon}</Emoji>
        </div>
        <div style={{ transform: `translateX(${(1 - title) * 300}px)`, opacity: title }}>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: m.color, letterSpacing: 4 }}>CARA {m.n} / 4</div>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: m.name.length > 10 ? 78 : 88, color: "white", lineHeight: 1 }}>{m.name}</div>
          <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 40, color: "white", opacity: 0.75, marginTop: 6 }}>({m.malay})</div>
        </div>
      </div>

      <div
        style={{
          marginTop: 60,
          width: 940,
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 58,
          lineHeight: 1.3,
          color: "white",
          textAlign: "center",
          transform: `scale(${def})`,
          opacity: def,
        }}
      >
        {m.defBefore}
        <Marker at={36} color={m.color}>{m.defKey}</Marker>
        {m.defAfter}
      </div>

      <div style={{ position: "absolute", top: tipsTop, width: 940, display: "flex", flexDirection: "column", gap: 24 }}>
        {m.tips.map((tip, i) => {
          const at = s(tip.at - m.from);
          const p = spring({ frame: frame - at, fps: FPS, config: { damping: 13 } });
          const check = spring({ frame: frame - at - 10, fps: FPS, config: { damping: 8 } });
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 26,
                background: "rgba(255,255,255,0.09)",
                borderLeft: `14px solid ${m.color}`,
                borderRadius: 26,
                padding: "22px 30px",
                transform: `translateX(${(1 - p) * -1100}px)`,
                opacity: p,
              }}
            >
              <Emoji size={64}>{tip.icon}</Emoji>
              <div style={{ flex: 1, fontFamily: FONT, fontWeight: 700, fontSize: 44, color: "white" }}>{tip.text}</div>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  background: m.color,
                  color: BG,
                  fontSize: 44,
                  fontWeight: 900,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `scale(${check})`,
                  fontFamily: FONT,
                }}
              >
                ✓
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- interlude (selingan) between sections ----------

const Interlude: React.FC<{ m: Mode }> = ({ m }) => {
  const frame = useCurrentFrame();
  // panel sweeps in, holds, sweeps out (~0.8s)
  const x = interpolate(frame, [0, 8, 16, 24], [-1200, 0, 0, 1200], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const textScale = interpolate(frame, [4, 10, 18], [0.6, 1.08, 1], clamp);
  return (
    <AbsoluteFill style={{ transform: `translateX(${x}px) skewX(-8deg)`, background: m.color, alignItems: "center", justifyContent: "center" }}>
      <div style={{ transform: `skewX(8deg) scale(${textScale})`, textAlign: "center", fontFamily: FONT, color: BG }}>
        <div style={{ fontSize: 70, fontWeight: 800, letterSpacing: 8 }}>CARA</div>
        <div style={{ fontSize: 360, fontWeight: 900, lineHeight: 0.9 }}>{m.n}</div>
        <div style={{ fontSize: 80, fontWeight: 900, letterSpacing: 4 }}>{m.name}</div>
      </div>
    </AbsoluteFill>
  );
};

const FlashCut: React.FC<{ color: string }> = ({ color }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ background: color, opacity: interpolate(frame, [0, 2, 8], [0, 0.7, 0], clamp) }} />;
};

// ---------- scene: recap ----------

const Recap: React.FC = () => {
  const frame = useCurrentFrame();
  const ingat = usePop(0, 8);
  const base = s(49 - 48.4);
  const msg1 = usePop(s(50.4 - 48.4), 10);
  const msg2 = usePop(s(52 - 48.4), 9);
  const wobble = Math.sin(frame / 4) * 3;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 300 }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 130, color: "white", transform: `scale(${ingat}) rotate(${wobble}deg)` }}>
        INGAT! <Emoji size={110}>🧠</Emoji>
      </div>
      <div style={{ display: "flex", gap: 22, marginTop: 40 }}>
        {MODES.map((m, i) => {
          const p = spring({ frame: frame - base - i * 6, fps: FPS, config: { damping: 9 } });
          return (
            <div
              key={m.n}
              style={{
                width: 220,
                padding: "26px 0",
                borderRadius: 34,
                background: m.color,
                textAlign: "center",
                transform: `translateY(${(1 - p) * 300}px) scale(${p})`,
                opacity: p,
                boxShadow: `0 16px 40px ${m.color}66`,
              }}
            >
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 150, color: BG, lineHeight: 1 }}>{m.name[0]}</div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 26, color: BG }}>{m.name}</div>
            </div>
          );
        })}
      </div>
      <div
        style={{
          marginTop: 70,
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 74,
          color: "white",
          textAlign: "center",
          lineHeight: 1.25,
          transform: `scale(${msg1})`,
          opacity: msg1,
        }}
      >
        Hipotermia
        <br />
        <Marker at={s(50.4 - 48.4) + 8} color="#5CE1A0">BOLEH DICEGAH</Marker> <Emoji size={70}>✅</Emoji>
      </div>
      <div
        style={{
          marginTop: 40,
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 80,
          color: "white",
          transform: `scale(${msg2})`,
          opacity: msg2,
        }}
      >
        Nurse kena <Marker at={s(52 - 48.4) + 6}>PEKA!</Marker> <Emoji size={76}>👀</Emoji>
      </div>
    </AbsoluteFill>
  );
};

// ---------- main composition ----------

export const DNPNVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames - 1], [1, 0], clamp);
  const fadeIn = interpolate(frame, [0, 8], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <Audio src={staticFile("narration.wav")} />
      <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut) }}>
        <Background />

        <Sequence from={0} durationInFrames={s(5)}>
          <IntroHook />
        </Sequence>
        <Sequence from={s(5)} durationInFrames={s(MODES[0].from) - s(5)}>
          <FourWays />
        </Sequence>
        {MODES.map((m) => (
          <Sequence key={m.n} from={s(m.from)} durationInFrames={s(m.to) - s(m.from)}>
            <ModeScene m={m} />
          </Sequence>
        ))}
        <Sequence from={s(48.4)}>
          <Recap />
        </Sequence>

        <TopBar />
        <Captions />

        {/* selingan: colour sweep with "CARA n" between sections */}
        {MODES.map((m) => (
          <Sequence key={`i${m.n}`} from={s(m.from) - 4} durationInFrames={26}>
            <Interlude m={m} />
          </Sequence>
        ))}
        <Sequence from={s(5) - 2} durationInFrames={10}>
          <FlashCut color="white" />
        </Sequence>
        <Sequence from={s(48.4) - 2} durationInFrames={10}>
          <FlashCut color={RECAP_COLOR} />
        </Sequence>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Nova · Lower third
// Who is speaking. Use once per person, in the first 3 seconds they talk.
// A short amber label (what they are to Nova), the name in white, the credential under it.
// Sits in the bottom band (1040 to 1236), under the captions. Never with the journey line.
// 1080 x 1920 (9:16). Edit only cfg.
export default function Graphic({ time, width, height }) {
  const cfg = {
    in: 0.2,
    out: 4.0, // null keeps it until the item ends
    label: 'Nova mentor', // '' hides it; sentence case, two words
    name: 'Kelly Britt',
    role: 'Former Assistant Director of Admissions, Stanford',
    bottom: 1236, // bottom edge of the block; stay above 1248 (the bottom 35%)
  };

  const T = {
    amber: '#EFA022',
    white: '#FFFFFF',
    meta: '#D9D9D9',
    font: "'Host Grotesk', Inter, sans-serif",
    shadow: '0 2px 6px rgba(0,0,0,0.45)',
  };
  const fr = (n) => n / 30;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const prog = (t0, dur) => clamp((time - t0) / dur);
  const easeOut = (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
  const easeIn = (x) => (x <= 0 ? 0 : Math.pow(2, 10 * x - 10));

  const leaveAt = cfg.out == null ? Infinity : cfg.out;
  const mask = (delay, enterFrames) => {
    const e = easeOut(prog(cfg.in + delay, fr(enterFrames)));
    const l = easeIn(prog(leaveAt + delay * 0.5, fr(8)));
    return (1 - e) * 130 + l * 130;
  };
  const shade = easeOut(prog(cfg.in, fr(14))) * (1 - easeIn(prog(leaveAt, fr(10))));
  const line = (text, delay, size, lh, weight, tracking, color) => (
    <div style={{ overflow: 'hidden', paddingBottom: 10, marginBottom: -10 }}>
      <div
        style={{
          transform: `translateY(${mask(delay, 13)}%)`,
          whiteSpace: 'nowrap',
          fontSize: size,
          lineHeight: `${lh}px`,
          fontWeight: weight,
          letterSpacing: tracking,
          color,
        }}
      >
        {text}
      </div>
    </div>
  );

  return (
    <div style={{ width, height, position: 'relative', fontFamily: T.font }}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: cfg.bottom - 440,
          width: 1080,
          height: 600,
          opacity: shade,
          background: 'radial-gradient(ellipse 62% 48% at 28% 62%, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 88,
          bottom: height - cfg.bottom,
          width: 904,
          textShadow: T.shadow,
        }}
      >
        {cfg.label
          ? line(cfg.label, 0, 32, 40, 500, '-0.01em', T.amber)
          : null}
        <div style={{ marginTop: cfg.label ? 10 : 0 }}>
          {line(cfg.name, fr(3), 64, 72, 500, '-0.035em', T.white)}
        </div>
        <div style={{ marginTop: 8 }}>
          {line(cfg.role, fr(7), 34, 44, 400, '-0.02em', T.meta)}
        </div>
      </div>
    </div>
  );
}

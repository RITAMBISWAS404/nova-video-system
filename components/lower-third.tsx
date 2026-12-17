// Nova · Lower third
// Who is speaking. Use once per person, in the first 3 seconds they talk.
// Credential first in the voice-over; here the name in amber, a chip beside it, the role under it.
// Sits in the bottom band (1040 to 1236), under the captions. Never with the journey line.
// 1080 x 1920 (9:16). Edit only cfg.
export default function Graphic({ time, width, height }) {
  const cfg = {
    in: 0.2,
    out: 4.0, // null keeps it until the item ends
    chip: 'Nova mentor', // '' hides the chip
    name: 'Kelly Britt',
    role: 'Former Assistant Director of Admissions at Stanford',
    bottom: 1236, // bottom edge of the block; stay above 1248 (the bottom 35%)
  };

  const T = {
    amber: '#EFA022',
    white: '#FFFFFF',
    meta: '#BFBFBF',
    font: "'Host Grotesk', Inter, sans-serif",
    shadow: '0 2px 6px rgba(0,0,0,0.45)',
    glass: 'linear-gradient(180deg, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.12) 100%), rgba(16,16,16,0.45)',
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
  const chipIn = easeOut(prog(cfg.in + fr(10), fr(8)));
  const chipOut = easeIn(prog(leaveAt, fr(6)));
  const shade = easeOut(prog(cfg.in, fr(14))) * (1 - easeIn(prog(leaveAt, fr(10))));

  return (
    <div style={{ width, height, position: 'relative', fontFamily: T.font }}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: cfg.bottom - 420,
          width: 1000,
          height: 560,
          opacity: shade,
          background: 'radial-gradient(ellipse 60% 50% at 25% 60%, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 88,
          bottom: height - cfg.bottom,
          width: 860,
          textShadow: T.shadow,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ overflow: 'hidden', paddingBottom: 10, marginBottom: -10 }}>
            <div
              style={{
                transform: `translateY(${mask(fr(4), 12)}%)`,
                fontSize: 56,
                lineHeight: '64px',
                fontWeight: 500,
                letterSpacing: '-0.03em',
                color: T.amber,
                whiteSpace: 'nowrap',
              }}
            >
              {cfg.name}
            </div>
          </div>
          {cfg.chip ? (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: 52,
                padding: '0 22px',
                borderRadius: 999,
                background: T.glass,
                border: '1px solid rgba(255,255,255,0.18)',
                color: T.white,
                fontSize: 26,
                fontWeight: 500,
                letterSpacing: '-0.01em',
                whiteSpace: 'nowrap',
                textShadow: 'none',
                opacity: chipIn * (1 - chipOut),
                transform: `scale(${(0.94 + 0.06 * chipIn) * (1 - 0.04 * chipOut)})`,
                transformOrigin: 'left center',
              }}
            >
              {cfg.chip}
            </div>
          ) : null}
        </div>
        <div style={{ overflow: 'hidden', paddingBottom: 10, marginTop: 6 }}>
          <div
            style={{
              transform: `translateY(${mask(fr(8), 12)}%)`,
              fontSize: 34,
              lineHeight: '44px',
              fontWeight: 400,
              letterSpacing: '-0.02em',
              color: T.meta,
            }}
          >
            {cfg.role}
          </div>
        </div>
      </div>
    </div>
  );
}

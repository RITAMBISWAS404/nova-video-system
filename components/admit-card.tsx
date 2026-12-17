// Nova · Admit card
// The payoff of a success story: the decision, the university, the Admitted pill.
// Warm glass, the only card on screen. Put the chime on the pill.
// 1080 x 1920 (9:16). Edit only cfg. Real names and real universities only.
export default function Graphic({ time, width, height }) {
  const cfg = {
    in: 0.2,
    out: 4.2, // null keeps it until the item ends
    top: 600,
    mark: 'KELLEY', // short name in the logo tile
    kicker: 'Decision · Business',
    school: 'Kelley School of Business',
    sub: 'Indiana University',
    pill: 'Admitted',
    rank: '#6', // '' hides the rank row
    rankLabel: ['in the US for', 'undergrad business'],
  };

  const T = {
    amber: '#EFA022',
    ink: '#090909',
    white: '#FFFFFF',
    lead: '#7F7F7F',
    meta: '#BFBFBF',
    font: "'Host Grotesk', Inter, sans-serif",
  };
  const fr = (n) => n / 30;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const prog = (t0, dur) => clamp((time - t0) / dur);
  const easeOut = (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
  const easeIn = (x) => (x <= 0 ? 0 : Math.pow(2, 10 * x - 10));

  const card = easeOut(prog(cfg.in, fr(22)));
  const leave = easeIn(prog(cfg.out == null ? Infinity : cfg.out, fr(9)));
  const riseO = (delay) => easeOut(prog(cfg.in + delay, fr(12)));
  const riseT = (delay) => `translateY(${(1 - riseO(delay)) * 24}px)`;
  const pillAt = cfg.in + 0.6;
  const pill = easeOut(prog(pillAt, fr(8)));
  const bloom = prog(pillAt, fr(24));
  const glow = bloom < 0.35 ? easeOut(bloom / 0.35) : 1 - 0.5 * easeOut((bloom - 0.35) / 0.65);

  return (
    <div style={{ width, height, position: 'relative', fontFamily: T.font }}>
      <div
        style={{
          position: 'absolute',
          left: 88,
          top: cfg.top,
          width: 904,
          boxSizing: 'border-box',
          padding: 56,
          borderRadius: 44,
          background: 'linear-gradient(110deg, rgba(65,53,36,0.62) 0%, rgba(20,20,20,0.62) 100%)',
          border: '1px solid rgba(255,255,255,0.10)',
          opacity: card * (1 - leave),
          transform: `translateY(${(1 - card) * 48 + leave * 24}px) scale(${0.98 + 0.02 * card})`,
          transformOrigin: 'center top',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          <div
            style={{
              width: 120,
              height: 120,
              flexShrink: 0,
              borderRadius: 32,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: T.white,
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: '0.08em',
              opacity: riseO(fr(4)), transform: riseT(fr(4)),
            }}
          >
            {cfg.mark}
          </div>
          <div>
            <div style={{ fontSize: 28, fontWeight: 500, color: T.meta, letterSpacing: '-0.01em', opacity: riseO(fr(6)), transform: riseT(fr(6)) }}>{cfg.kicker}</div>
            <div style={{ fontSize: 52, fontWeight: 500, color: T.white, letterSpacing: '-0.03em', lineHeight: 1.1, marginTop: 6, opacity: riseO(fr(9)), transform: riseT(fr(9)) }}>
              {cfg.school}
            </div>
            <div style={{ fontSize: 32, color: T.lead, letterSpacing: '-0.02em', marginTop: 6, opacity: riseO(fr(12)), transform: riseT(fr(12)) }}>{cfg.sub}</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 40, marginTop: 52 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              height: 76,
              padding: '0 32px',
              borderRadius: 999,
              background: T.amber,
              color: T.ink,
              fontSize: 32,
              fontWeight: 600,
              letterSpacing: '-0.01em',
              opacity: pill,
              transform: `scale(${0.94 + 0.06 * pill})`,
              transformOrigin: 'left center',
              boxShadow: `0 0 ${80 * glow}px rgba(239,160,34,${0.55 * glow})`,
            }}
          >
            <div style={{ width: 14, height: 14, borderRadius: 7, background: T.ink }} />
            {cfg.pill}
          </div>
          {cfg.rank ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, opacity: riseO(0.85), transform: riseT(0.85) }}>
              <div style={{ fontSize: 88, color: T.amber, letterSpacing: '-0.05em', lineHeight: 1 }}>{cfg.rank}</div>
              <div style={{ fontSize: 26, color: T.meta, lineHeight: 1.25 }}>
                {cfg.rankLabel.map((l, i) => (
                  <div key={i}>{l}</div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

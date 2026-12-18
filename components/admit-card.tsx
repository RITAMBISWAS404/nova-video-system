// Nova · Admit card
// The payoff of a success story: where they got in, and the Admitted pill.
// Graphite glass, the only card on screen. Put the chime on the pill.
// 1080 x 1920 (9:16). Edit only cfg. Real names and real universities only.
export default function Graphic({ time, width, height }) {
  const cfg = {
    in: 0.2,
    out: 4.2, // null keeps it until the item ends
    top: 560,
    mark: 'IU', // two or three letters for the tile, or '' to hide it
    kicker: 'Admitted to', // small line above the school
    school: ['Kelley School', 'of Business'], // one or two lines
    sub: 'Indiana University',
    pill: 'Admitted',
    rank: '#6', // '' hides the rank
    rankLabel: ['in the US for', 'undergrad business'],
  };

  const T = {
    amber: '#EFA022',
    ink: '#090909',
    white: '#FFFFFF',
    meta: '#BFBFBF',
    font: "'Host Grotesk', Inter, sans-serif",
    glass: 'linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 100%), rgba(18,18,18,0.72)',
    edge: 'rgba(255,255,255,0.14)',
  };
  const fr = (n) => n / 30;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const prog = (t0, dur) => clamp((time - t0) / dur);
  const easeOut = (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
  const easeIn = (x) => (x <= 0 ? 0 : Math.pow(2, 10 * x - 10));

  const card = easeOut(prog(cfg.in, fr(20)));
  const leave = easeIn(prog(cfg.out == null ? Infinity : cfg.out, fr(9)));
  const riseO = (delay) => easeOut(prog(cfg.in + delay, fr(14)));
  const riseT = (delay) => `translateY(${(1 - riseO(delay)) * 20}px)`;
  const pillAt = cfg.in + 0.7;
  const pill = easeOut(prog(pillAt, fr(8)));
  const bloom = prog(pillAt, fr(24));
  const glow = bloom < 0.35 ? easeOut(bloom / 0.35) : 1 - 0.55 * easeOut((bloom - 0.35) / 0.65);

  return (
    <div style={{ width, height, position: 'relative', fontFamily: T.font }}>
      <div
        style={{
          position: 'absolute',
          left: 88,
          top: cfg.top,
          width: 904,
          boxSizing: 'border-box',
          padding: '56px 56px 60px',
          borderRadius: 44,
          background: T.glass,
          border: `1px solid ${T.edge}`,
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 40px 120px rgba(0,0,0,0.35)',
          opacity: card * (1 - leave),
          transform: `translateY(${(1 - card) * 48 + leave * 24}px)`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 32 }}>
          <div>
            <div style={{ fontSize: 32, fontWeight: 500, color: T.meta, letterSpacing: '-0.01em', opacity: riseO(fr(4)), transform: riseT(fr(4)) }}>
              {cfg.kicker}
            </div>
            <div style={{ marginTop: 18 }}>
              {cfg.school.map((line, i) => (
                <div
                  key={i}
                  style={{
                    fontSize: 76,
                    lineHeight: '82px',
                    fontWeight: 500,
                    color: T.white,
                    letterSpacing: '-0.045em',
                    opacity: riseO(fr(7 + i * 3)),
                    transform: riseT(fr(7 + i * 3)),
                  }}
                >
                  {line}
                </div>
              ))}
            </div>
            <div style={{ fontSize: 36, color: T.meta, letterSpacing: '-0.02em', marginTop: 14, opacity: riseO(fr(13)), transform: riseT(fr(13)) }}>
              {cfg.sub}
            </div>
          </div>
          {cfg.mark ? (
            <div
              style={{
                width: 112,
                height: 112,
                flexShrink: 0,
                borderRadius: 32,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: T.white,
                fontSize: 36,
                fontWeight: 600,
                letterSpacing: '-0.02em',
                opacity: riseO(fr(4)),
                transform: riseT(fr(4)),
              }}
            >
              {cfg.mark}
            </div>
          ) : null}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 32, marginTop: 56 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              height: 84,
              padding: '0 36px 0 30px',
              borderRadius: 999,
              background: T.amber,
              color: T.ink,
              fontSize: 36,
              fontWeight: 600,
              letterSpacing: '-0.02em',
              opacity: pill,
              transform: `scale(${0.94 + 0.06 * pill})`,
              transformOrigin: 'left center',
              boxShadow: `0 0 ${90 * glow}px rgba(239,160,34,${0.5 * glow})`,
            }}
          >
            <div style={{ width: 16, height: 16, borderRadius: 8, background: T.ink }} />
            {cfg.pill}
          </div>
          {cfg.rank ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 22, opacity: riseO(0.95), transform: riseT(0.95) }}>
              <div style={{ fontSize: 30, color: T.meta, lineHeight: 1.25, textAlign: 'right' }}>
                {cfg.rankLabel.map((l, i) => (
                  <div key={i}>{l}</div>
                ))}
              </div>
              <div style={{ fontSize: 96, color: T.white, letterSpacing: '-0.05em', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{cfg.rank}</div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

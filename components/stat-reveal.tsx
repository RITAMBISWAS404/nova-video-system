// Nova · Stat reveal
// One number that matters, rolling up like an odometer, its unit small beside it,
// one or two lines under it saying what it means. One per scene.
// 1080 x 1920 (9:16). Edit only cfg. style: 'type' (amber figure) | 'capsule' (dark figure on a solid amber card).
export default function Graphic({ time, width, height }) {
  const cfg = {
    in: 0.2,
    out: 3.4, // null keeps it until the item ends
    prefix: '₹',
    value: '219', // as it should read: '547', '28.7', '1,240'
    suffix: 'Cr',
    label: ['in financial awards that cut', 'the cost of studying abroad.'],
    style: 'type',
    top: 600,
  };

  const T = {
    amber: '#EFA022',
    white: '#FFFFFF',
    ink: '#090909',
    font: "'Host Grotesk', Inter, sans-serif",
  };
  const fr = (n) => n / 30;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const prog = (t0, dur) => clamp((time - t0) / dur);
  const easeOut = (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
  const easeIn = (x) => (x <= 0 ? 0 : Math.pow(2, 10 * x - 10));

  const capsule = cfg.style === 'capsule';
  const size = capsule ? 200 : 220;
  const leaveAt = cfg.out == null ? Infinity : cfg.out;
  const leave = easeIn(prog(leaveAt, fr(9)));
  const cardIn = easeOut(prog(cfg.in, fr(12)));
  const numStart = cfg.in + (capsule ? fr(6) : 0);
  const chars = cfg.value.split('');
  const digitsAfter = (i) => chars.slice(i + 1).filter((c) => c >= '0' && c <= '9').length;
  const numIn = easeOut(prog(numStart, fr(6)));
  const color = capsule ? T.ink : T.amber;

  const figure = (
    <div style={{ display: 'flex', alignItems: 'baseline', color, opacity: numIn }}>
      {cfg.prefix ? <span style={{ fontSize: size * 0.55, marginRight: 8, letterSpacing: '-0.02em' }}>{cfg.prefix}</span> : null}
      {chars.map((c, i) => {
        if (c < '0' || c > '9') {
          return (
            <span key={i} style={{ fontSize: size, lineHeight: 1, letterSpacing: '-0.04em' }}>
              {c}
            </span>
          );
        }
        const d = Number(c);
        const roll = easeOut(prog(numStart + digitsAfter(i) * fr(1.5), fr(18))) * d;
        return (
          <span key={i} style={{ display: 'inline-block', height: size, overflow: 'hidden', fontSize: size, lineHeight: 1, letterSpacing: '-0.04em' }}>
            <span style={{ display: 'block', transform: `translateY(${-roll * size}px)` }}>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => (
                <span key={k} style={{ display: 'block', height: size }}>
                  {k}
                </span>
              ))}
            </span>
          </span>
        );
      })}
      {cfg.suffix ? <span style={{ fontSize: size * 0.36, marginLeft: 18, letterSpacing: '-0.02em' }}>{cfg.suffix}</span> : null}
    </div>
  );

  const labelStart = numStart + fr(20);

  return (
    <div style={{ width, height, position: 'relative', fontFamily: T.font, opacity: 1 - leave, fontVariantNumeric: 'tabular-nums' }}>
      <div style={{ position: 'absolute', left: 88, top: cfg.top + leave * 24, width: 904 }}>
        {capsule ? (
          <div
            style={{
              borderRadius: 44,
              padding: '48px 56px 64px',
              background: 'linear-gradient(180deg, #F4B54A 0%, #EFA022 45%)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.35)',
              opacity: cardIn,
              transform: `scale(${0.96 + 0.04 * cardIn})`,
              transformOrigin: 'left top',
            }}
          >
            {figure}
          </div>
        ) : (
          figure
        )}
        <div style={{ marginTop: capsule ? 40 : 24 }}>
          {cfg.label.map((line, i) => {
            const e = easeOut(prog(labelStart + i * fr(5), fr(12)));
            return (
              <div key={i} style={{ overflow: 'hidden', paddingBottom: 8, marginBottom: -8 }}>
                <div
                  style={{
                    transform: `translateY(${(1 - e) * 130}%)`,
                    fontSize: 48,
                    lineHeight: '56px',
                    letterSpacing: '-0.03em',
                    color: T.white,
                    textShadow: '0 2px 6px rgba(0,0,0,0.45)',
                  }}
                >
                  {line}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

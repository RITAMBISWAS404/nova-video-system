// Nova · Compare bars
// Them vs us in one look. Grey is the usual way, amber is ours. Two bars, one multiple.
// Bars run left to right so both fit the 9:16 safe area. Every figure needs its source on screen.
// Example figures are from nova.ambitio.club: check them before you post.
// 1080 x 1920 (9:16). Edit only cfg.
export default function Graphic({ time, width, height }) {
  const cfg = {
    in: 0.2,
    out: 5.0, // null keeps it until the item ends
    title: [
      ['Same universities.', 'lead'],
      ['Different odds.', 'pay'],
    ],
    them: { label: 'All applicants', value: '3.2', unit: '%' },
    us: { label: 'Ambitio students', value: '28.7', unit: '%' },
    multiple: '8x',
    multipleLabel: 'higher admit rate',
    source: 'Source: Ambitio admissions data',
  };

  const T = {
    amber: '#EFA022',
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

  const leave = easeIn(prog(cfg.out == null ? Infinity : cfg.out, fr(9)));
  const a = parseFloat(cfg.them.value);
  const b = parseFloat(cfg.us.value);
  const max = Math.max(a, b);
  const maxW = 600;
  const bars = [
    { d: cfg.them, w: Math.max(96, (a / max) * maxW), y: 780, at: cfg.in + 0.5, frames: 16, ours: false },
    { d: cfg.us, w: Math.max(96, (b / max) * maxW), y: 990, at: cfg.in + 0.85, frames: 26, ours: true },
  ];
  const decimals = (v) => (v.indexOf('.') >= 0 ? v.split('.')[1].length : 0);
  const mult = easeOut(prog(cfg.in + 1.8, fr(8)));

  return (
    <div style={{ width, height, position: 'relative', fontFamily: T.font, opacity: 1 - leave, fontVariantNumeric: 'tabular-nums' }}>
      <div style={{ position: 'absolute', left: 88, top: 300, width: 904 }}>
        {cfg.title.map((line, i) => {
          const e = easeOut(prog(cfg.in + i * fr(5), fr(14)));
          return (
            <div key={i} style={{ overflow: 'hidden', height: 96, marginBottom: -14 }}>
              <div
                style={{
                  transform: `translateY(${(1 - e) * 130}%)`,
                  fontSize: 76,
                  lineHeight: '82px',
                  letterSpacing: '-0.05em',
                  color: line[1] === 'lead' ? T.lead : T.white,
                }}
              >
                {line[0]}
              </div>
            </div>
          );
        })}
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 22,
            marginTop: 40,
            opacity: mult,
            transform: `scale(${0.94 + 0.06 * mult})`,
            transformOrigin: 'left center',
          }}
        >
          <div style={{ fontSize: 132, color: T.white, letterSpacing: '-0.05em', lineHeight: 1 }}>{cfg.multiple}</div>
          <div style={{ fontSize: 40, color: T.white, letterSpacing: '-0.025em' }}>{cfg.multipleLabel}</div>
        </div>
      </div>
      {bars.map((bar, i) => {
        const e = easeOut(prog(bar.at, fr(bar.frames)));
        const v = parseFloat(bar.d.value) * e;
        return (
          <div key={i} style={{ position: 'absolute', left: 88, top: bar.y, width: 904 }}>
            <div
              style={{
                fontSize: 34,
                fontWeight: 500,
                letterSpacing: '-0.015em',
                color: bar.ours ? T.white : T.meta,
                opacity: easeOut(prog(bar.at - fr(4), fr(10))),
              }}
            >
              {bar.d.label}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 28, marginTop: 18 }}>
              <div
                style={{
                  width: bar.w,
                  height: 96,
                  flexShrink: 0,
                  borderRadius: 32,
                  transform: `scaleX(${e})`,
                  transformOrigin: 'left center',
                  background: bar.ours ? 'linear-gradient(180deg, #F4B54A 0%, #EFA022 55%)' : 'rgba(255,255,255,0.10)',
                  boxShadow: bar.ours ? 'inset 0 1px 0 rgba(255,255,255,0.35)' : 'inset 0 1px 0 rgba(255,255,255,0.10)',
                }}
              />
              <div
                style={{
                  fontSize: bar.ours ? 88 : 72,
                  lineHeight: 1,
                  letterSpacing: '-0.045em',
                  whiteSpace: 'nowrap',
                  color: bar.ours ? T.amber : T.meta,
                  opacity: e,
                  transform: `translateX(${(e - 1) * (bar.w + 28)}px)`,
                }}
              >
                {v.toFixed(decimals(bar.d.value))}
                <span style={{ fontSize: bar.ours ? 44 : 36, marginLeft: 6, letterSpacing: '-0.02em' }}>{bar.d.unit}</span>
              </div>
            </div>
          </div>
        );
      })}
      <div
        style={{
          position: 'absolute',
          left: 88,
          top: 1190,
          fontSize: 26,
          color: T.lead,
          opacity: easeOut(prog(cfg.in + 1.2, fr(12))),
        }}
      >
        {cfg.source}
      </div>
    </div>
  );
}

// Nova · Compare bars
// Them vs us in one look. Grey is the usual way, amber is ours. Two bars, one multiple.
// Every figure needs its source on screen. Example figures are from nova.ambitio.club:
// check them before you post.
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
  const maxH = 420;
  const base = 1150;
  const bars = [
    { d: cfg.them, h: Math.max(96, (a / max) * maxH), x: 196, at: cfg.in + 0.5, frames: 16, ours: false },
    { d: cfg.us, h: Math.max(96, (b / max) * maxH), x: 584, at: cfg.in + 0.85, frames: 24, ours: true },
  ];
  const decimals = (v) => (v.indexOf('.') >= 0 ? v.split('.')[1].length : 0);
  const mult = easeOut(prog(cfg.in + 1.7, fr(8)));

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
            gap: 20,
            marginTop: 36,
            opacity: mult,
            transform: `scale(${0.94 + 0.06 * mult})`,
            transformOrigin: 'left center',
          }}
        >
          <div style={{ fontSize: 120, color: T.amber, letterSpacing: '-0.05em', lineHeight: 1 }}>{cfg.multiple}</div>
          <div style={{ fontSize: 36, color: T.white, letterSpacing: '-0.02em' }}>{cfg.multipleLabel}</div>
        </div>
      </div>
      {bars.map((bar, i) => {
        const e = easeOut(prog(bar.at, fr(bar.frames)));
        const v = parseFloat(bar.d.value) * e;
        return (
          <div key={i}>
            <div
              style={{
                position: 'absolute',
                left: bar.x,
                width: 300,
                top: base - bar.h * e - 92,
                fontSize: bar.ours ? 72 : 56,
                letterSpacing: '-0.04em',
                color: bar.ours ? T.amber : T.lead,
                opacity: e,
              }}
            >
              {v.toFixed(decimals(bar.d.value))}
              <span style={{ fontSize: bar.ours ? 36 : 30, marginLeft: 4 }}>{bar.d.unit}</span>
            </div>
            <div
              style={{
                position: 'absolute',
                left: bar.x,
                top: base - bar.h,
                width: 300,
                height: bar.h,
                borderRadius: 32,
                transform: `scaleY(${e})`,
                transformOrigin: 'center bottom',
                background: bar.ours
                  ? 'linear-gradient(180deg, #EFA022 0%, rgba(239,160,34,0.75) 60%, rgba(213,131,0,0.2) 100%)'
                  : 'rgba(255,255,255,0.06)',
                border: bar.ours ? 'none' : '1px solid rgba(255,255,255,0.08)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: bar.x,
                top: base + 22,
                width: 300,
                fontSize: 30,
                fontWeight: 500,
                letterSpacing: '-0.01em',
                color: bar.ours ? T.white : T.lead,
                opacity: easeOut(prog(bar.at, fr(10))),
              }}
            >
              {bar.d.label}
            </div>
          </div>
        );
      })}
      <div
        style={{
          position: 'absolute',
          left: 88,
          top: base + 76,
          fontSize: 22,
          color: T.lead,
          opacity: easeOut(prog(cfg.in + 1.2, fr(12))),
        }}
      >
        {cfg.source}
      </div>
    </div>
  );
}

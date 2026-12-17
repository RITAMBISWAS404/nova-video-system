// Nova · Quote
// A student or parent in their own words, quoted exactly. Last beat of a story, before the end card.
// Curly quotes, the opening mark hangs in the margin. Break the lines yourself.
// 1080 x 1920 (9:16). Edit only cfg.
export default function Graphic({ time, width, height }) {
  const cfg = {
    in: 0.2,
    out: 4.6, // null keeps it until the item ends
    top: 420,
    lines: ['“Unlike most consultancies,', 'they become true partners', 'in your journey.”'],
    name: 'Thiru Veleyudham',
    role: 'Computer Science',
    onFootage: false,
  };

  const T = {
    amber: '#EFA022',
    white: '#FFFFFF',
    meta: '#BFBFBF',
    font: "'Host Grotesk', Inter, sans-serif",
    shadow: '0 2px 6px rgba(0,0,0,0.45)',
  };
  const fr = (n) => n / 30;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const prog = (t0, dur) => clamp((time - t0) / dur);
  const easeOut = (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
  const easeIn = (x) => (x <= 0 ? 0 : Math.pow(2, 10 * x - 10));

  const leaveAt = cfg.out == null ? Infinity : cfg.out;
  const leave = easeIn(prog(leaveAt, fr(9)));
  const nameAt = cfg.in + cfg.lines.length * fr(5) + fr(10);
  const nameIn = easeOut(prog(nameAt, fr(12)));

  return (
    <div style={{ width, height, position: 'relative', fontFamily: T.font, textShadow: cfg.onFootage ? T.shadow : 'none' }}>
      <div style={{ position: 'absolute', left: 88, top: cfg.top, width: 904, opacity: 1 - leave }}>
        {cfg.lines.map((line, i) => {
          const e = easeOut(prog(cfg.in + i * fr(5), fr(14)));
          const hang = i === 0 && line.charAt(0) === '“';
          return (
            <div key={i} style={{ clipPath: 'inset(0 -200px 0 -200px)', height: 86, marginBottom: -14 }}>
              <div
                style={{
                  transform: `translateY(${(1 - e) * 130 + leave * 40}%)`,
                  marginLeft: hang ? '-0.42em' : 0,
                  fontSize: 64,
                  lineHeight: '72px',
                  letterSpacing: '-0.05em',
                  color: T.white,
                  whiteSpace: 'nowrap',
                }}
              >
                {line}
              </div>
            </div>
          );
        })}
        <div style={{ marginTop: 64, opacity: nameIn, transform: `translateY(${(1 - nameIn) * 20}px)` }}>
          <div style={{ fontSize: 44, fontWeight: 500, letterSpacing: '-0.03em', color: T.amber }}>{cfg.name}</div>
          <div style={{ fontSize: 32, letterSpacing: '-0.02em', color: T.meta, marginTop: 6 }}>{cfg.role}</div>
        </div>
      </div>
    </div>
  );
}

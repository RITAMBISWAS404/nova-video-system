// Nova · Hook title
// The first words of a reel, on screen in the first 2 to 3 seconds.
// Grey lead-in, white payoff, one amber key phrase. Lines break where you break them.
// 1080 x 1920 (9:16). Edit only cfg. Tones: 'lead' grey, 'pay' white, 'key' amber.
export default function Graphic({ time, width, height }) {
  const cfg = {
    in: 0.1, // seconds after the item starts
    out: 2.8, // seconds when it leaves; null keeps it until the item ends
    top: 300, // y of the first line; stay below 270
    size: 88, // px at 1080 wide
    onFootage: false, // true: the lead turns white and every line gets a soft shadow
    lines: [
      [['Tutoring 200+ students', 'lead']],
      [['took him all the way to', 'lead']],
      [['5 US universities.', 'key']],
    ],
  };

  const T = {
    amber: '#EFA022',
    white: '#FFFFFF',
    lead: '#7F7F7F',
    font: "'Host Grotesk', Inter, sans-serif",
    shadow: '0 2px 6px rgba(0,0,0,0.45)',
  };
  const fr = (n) => n / 30;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const prog = (t0, dur) => clamp((time - t0) / dur);
  const easeOut = (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
  const easeIn = (x) => (x <= 0 ? 0 : Math.pow(2, 10 * x - 10));

  const lh = Math.round(cfg.size * 1.08);
  const leaveAt = cfg.out == null ? Infinity : cfg.out;
  const color = (tone) => (tone === 'key' ? T.amber : tone === 'pay' || cfg.onFootage ? T.white : T.lead);

  return (
    <div style={{ width, height, position: 'relative', fontFamily: T.font }}>
      <div style={{ position: 'absolute', left: 88, top: cfg.top, width: 904 }}>
        {cfg.lines.map((line, i) => {
          const enter = easeOut(prog(cfg.in + i * fr(5), fr(14)));
          const leave = easeIn(prog(leaveAt + i * fr(2), fr(9)));
          const y = (1 - enter) * 130 + leave * 130;
          return (
            <div key={i} style={{ overflow: 'hidden', height: lh + 18, marginBottom: -18 }}>
              <div
                style={{
                  transform: `translateY(${y}%)`,
                  fontSize: cfg.size,
                  lineHeight: `${lh}px`,
                  letterSpacing: '-0.05em',
                  whiteSpace: 'nowrap',
                  textShadow: cfg.onFootage ? T.shadow : 'none',
                }}
              >
                {line.map((seg, j) => (
                  <span key={j} style={{ color: color(seg[1]), fontWeight: seg[1] === 'key' ? 600 : 400 }}>
                    {seg[0]}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

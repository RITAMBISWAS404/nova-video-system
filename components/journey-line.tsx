// Nova · Journey line
// The signature. One gold line that rises across the reel, a dot for each beat of the story,
// a glowing end dot on the result. Lay it as ONE long item under the whole story so it carries
// across every cut. Each step's 'at' is when the line reaches that dot (seconds from item start).
// 1080 x 1920 (9:16). Edit only cfg.
export default function Graphic({ time, width, height }) {
  const cfg = {
    in: 0.2, // when the line starts drawing in from the left edge
    out: null, // seconds when it leaves; null keeps it until the item ends
    y0: 1240, // height at the left edge (stay above 1248)
    y1: 1110, // height at the right edge
    steps: [
      { label: 'Where it started', at: 1.0 },
      { label: 'Helping others', at: 2.6 },
      { label: 'Admitted', at: 4.4, end: true },
    ],
  };

  const T = {
    amber: '#EFA022',
    ink: '#090909',
    white: '#FFFFFF',
    font: "'Host Grotesk', Inter, sans-serif",
    glass: 'linear-gradient(180deg, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.12) 100%), rgba(16,16,16,0.45)',
  };
  const fr = (n) => n / 30;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const prog = (t0, dur) => clamp((time - t0) / dur);
  const easeOut = (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
  const easeIn = (x) => (x <= 0 ? 0 : Math.pow(2, 10 * x - 10));
  const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

  const xStart = -20;
  const xEnd = 1100;
  const yAt = (x) => {
    const u = clamp((x - xStart) / (xEnd - xStart));
    return cfg.y0 - (cfg.y0 - cfg.y1) * (1 - Math.pow(1 - u, 2.2));
  };
  const n = cfg.steps.length;
  const dotX = cfg.steps.map((s, i) => (n === 1 ? 540 : 230 + (i * (850 - 230)) / (n - 1)));

  // The head arrives at each dot at that step's time, easing in and out between dots.
  const keys = [{ t: cfg.in, x: xStart }].concat(cfg.steps.map((s, i) => ({ t: s.at, x: dotX[i] })));
  const seg = keys.filter((k) => k.t <= time).length;
  const headX =
    seg === 0
      ? xStart
      : seg >= keys.length
        ? keys[keys.length - 1].x
        : keys[seg - 1].x + (keys[seg].x - keys[seg - 1].x) * easeInOut(prog(keys[seg - 1].t, keys[seg].t - keys[seg - 1].t));

  const count = Math.max(1, Math.ceil((headX - xStart) / 12));
  const path = Array.from({ length: count + 1 }, (v, i) => {
    const x = xStart + ((headX - xStart) * i) / count;
    return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${yAt(x).toFixed(1)}`;
  }).join(' ');

  const leave = easeIn(prog(cfg.out == null ? Infinity : cfg.out, fr(10)));
  const started = time >= cfg.in;

  return (
    <div style={{ width, height, position: 'relative', fontFamily: T.font, opacity: 1 - leave }}>
      <svg width={width} height={height} viewBox="0 0 1080 1920" style={{ position: 'absolute', left: 0, top: 0 }}>
        <defs>
          <radialGradient id="novaHeadGlow">
            <stop offset="0" stopColor={T.amber} stopOpacity="0.55" />
            <stop offset="1" stopColor={T.amber} stopOpacity="0" />
          </radialGradient>
        </defs>
        {started ? <path d={path} fill="none" stroke={T.amber} strokeWidth="16" strokeLinecap="round" opacity="0.16" /> : null}
        {started ? <path d={path} fill="none" stroke={T.amber} strokeWidth="4" strokeLinecap="round" /> : null}
        {cfg.steps.map((s, i) => {
          const e = easeOut(prog(s.at, fr(10)));
          const r = s.end ? 12 : 8;
          return time >= s.at ? (
            <g key={i}>
              {s.end ? <circle cx={dotX[i]} cy={yAt(dotX[i])} r={70 * e} fill="url(#novaHeadGlow)" /> : null}
              <circle cx={dotX[i]} cy={yAt(dotX[i])} r={r * (0.6 + 0.4 * e)} fill={T.amber} stroke={T.ink} strokeWidth="3" />
            </g>
          ) : null;
        })}
        {started && headX > 0 && headX < 1080 ? (
          <g>
            <circle cx={headX} cy={yAt(headX)} r="34" fill="url(#novaHeadGlow)" />
            <circle cx={headX} cy={yAt(headX)} r="7" fill="#FFE3B0" />
          </g>
        ) : null}
      </svg>
      {cfg.steps.map((s, i) => {
        const e = easeOut(prog(s.at, fr(8)));
        return time >= s.at ? (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: dotX[i],
              top: yAt(dotX[i]) - 22 - 56,
              transform: `translateX(-50%) scale(${0.94 + 0.06 * e})`,
              opacity: e,
              height: 56,
              padding: '0 22px',
              display: 'flex',
              alignItems: 'center',
              borderRadius: 999,
              whiteSpace: 'nowrap',
              background: s.end ? T.amber : T.glass,
              border: s.end ? 'none' : '1px solid rgba(255,255,255,0.18)',
              color: s.end ? T.ink : T.white,
              fontSize: 26,
              fontWeight: s.end ? 600 : 500,
              letterSpacing: '-0.01em',
            }}
          >
            {s.label}
          </div>
        ) : null;
      })}
    </div>
  );
}

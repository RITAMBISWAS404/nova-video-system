// Nova · Caption lockup
// Burned-in captions for A-roll. One lockup at a time: a small line of connecting words,
// then the keyword large under it. Words blur in on their spoken time; a lockup cuts out
// when the next one starts. Amber on one lockup in three at most.
// 1080 x 1920 (9:16). Edit only cfg. Fill word times from Cardboard's transcript
// (cb audio transcribe --format words); times are seconds from the item's start.
export default function Graphic({ time, width, height }) {
  const cfg = {
    y: 940, // centre of the lockup: on a talking head's chest, clear of the bottom band (1040 to 1236)
    small: 54, // connecting words, px
    big: 88, // keyword, px
    lockups: [
      { end: 1.9, small: [['Most', 0.0], ['essays', 0.2], ['open', 0.45]], big: [['the same way', 0.75]] },
      { end: 4.0, small: [['with', 2.0], ['a', 2.15]], big: [['childhood dream', 2.3]], accent: true },
      { end: 6.0, small: [['and', 4.1], ['readers', 4.25], ['stop', 4.6]], big: [['reading', 4.85]] },
    ],
  };

  const T = {
    amber: '#EFA022',
    white: '#FFFFFF',
    font: "'Host Grotesk', Inter, sans-serif",
    shadow: '0 2px 6px rgba(0,0,0,0.45)',
  };
  const fr = (n) => n / 30;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const prog = (t0, dur) => clamp((time - t0) / dur);
  const easeOut = (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));

  const startOf = (l) => (l.small.length ? l.small[0][1] : l.big[0][1]);
  const current = cfg.lockups.filter((l) => time >= startOf(l) && time < l.end)[0];
  if (!current) return <div style={{ width, height }} />;

  const word = (w, i, size, weight, color, isBig) => {
    const e = easeOut(prog(w[1], fr(isBig ? 8 : 4)));
    return (
      <span
        key={i}
        style={{
          display: 'inline-block',
          marginRight: '0.24em',
          fontSize: size,
          fontWeight: weight,
          color,
          opacity: time < w[1] ? 0 : e,
          filter: isBig ? 'none' : `blur(${(1 - e) * 8}px)`,
          transform: isBig ? `scale(${0.94 + 0.06 * e})` : 'none',
          transformOrigin: '50% 80%',
        }}
      >
        {w[0]}
      </span>
    );
  };

  return (
    <div style={{ width, height, position: 'relative', fontFamily: T.font }}>
      <div
        style={{
          position: 'absolute',
          left: 88,
          width: 904,
          top: cfg.y,
          transform: 'translateY(-50%)',
          textAlign: 'center',
          textShadow: T.shadow,
        }}
      >
        <div style={{ lineHeight: 1.2, letterSpacing: '-0.02em' }}>
          {current.small.map((w, i) => word(w, i, cfg.small, 500, T.white, false))}
        </div>
        <div style={{ lineHeight: 1.05, letterSpacing: '-0.04em' }}>
          {current.big.map((w, i) => word(w, i, cfg.big, 600, current.accent ? T.amber : T.white, true))}
        </div>
      </div>
    </div>
  );
}

// Nova · Comment CTA
// The ask at the end of an educational reel: comment one word to get something useful.
// The comment bar is the hero; the word types in, the amber button sends it.
// Only promise what someone will really send. 1080 x 1920 (9:16). Edit only cfg.
export default function Graphic({ time, width, height }) {
  const cfg = {
    in: 0.2,
    out: null, // usually runs to the end of the reel
    lead: 'Want the full essay breakdown?',
    sub: 'Comment the word below.',
    word: 'KELLEY',
    top: 620,
  };

  const T = {
    amber: '#EFA022',
    ink: '#090909',
    white: '#FFFFFF',
    lead: '#7F7F7F',
    font: "'Host Grotesk', Inter, sans-serif",
  };
  const fr = (n) => n / 30;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const prog = (t0, dur) => clamp((time - t0) / dur);
  const easeOut = (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
  const easeIn = (x) => (x <= 0 ? 0 : Math.pow(2, 10 * x - 10));

  const leave = easeIn(prog(cfg.out == null ? Infinity : cfg.out, fr(9)));
  const line = (i) => easeOut(prog(cfg.in + i * fr(5), fr(14)));
  const barAt = cfg.in + fr(14);
  const bar = easeOut(prog(barAt, fr(16)));
  const typeAt = barAt + 0.45;
  const typed = Math.max(0, Math.min(cfg.word.length, Math.floor((time - typeAt) * 12)));
  const typedDone = typeAt + cfg.word.length / 12;
  const caretOn = time < typedDone + 0.2 ? Math.floor(time * 2.5) % 2 === 0 || (time > typeAt && time < typedDone) : false;
  const press = prog(typedDone + 0.25, fr(10));
  const pressScale = press <= 0 || press >= 1 ? 1 : press < 0.4 ? 1 - 0.1 * easeOut(press / 0.4) : 0.9 + 0.1 * easeOut((press - 0.4) / 0.6);
  const sent = easeOut(prog(typedDone + 0.4, fr(14)));

  return (
    <div style={{ width, height, position: 'relative', fontFamily: T.font, opacity: 1 - leave }}>
      <div style={{ position: 'absolute', left: 88, top: cfg.top, width: 904, textAlign: 'center' }}>
        {[cfg.lead, cfg.sub].map((t, i) => (
          <div key={i} style={{ overflow: 'hidden', height: 82, marginBottom: -12 }}>
            <div
              style={{
                transform: `translateY(${(1 - line(i)) * 130}%)`,
                fontSize: 60,
                lineHeight: '70px',
                letterSpacing: '-0.05em',
                color: i === 0 ? T.white : T.lead,
              }}
            >
              {t}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          position: 'absolute',
          left: 88,
          top: cfg.top + 220,
          width: 904,
          height: 128,
          boxSizing: 'border-box',
          padding: '0 20px 0 24px',
          borderRadius: 999,
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          background: 'linear-gradient(180deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.03) 100%), rgba(14,14,14,0.72)',
          border: `1px solid rgba(239,160,34,${0.15 + 0.45 * sent})`,
          boxShadow: `0 0 ${60 * sent}px rgba(239,160,34,${0.25 * sent})`,
          opacity: bar,
          transform: `translateY(${(1 - bar) * 32}px)`,
        }}
      >
        <div style={{ width: 80, height: 80, borderRadius: 40, background: 'linear-gradient(160deg, #F4B54A, #D58300)', flexShrink: 0 }} />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', fontSize: 48, fontWeight: 500, letterSpacing: '0.04em', color: T.white }}>
          {cfg.word.slice(0, typed)}
          <div style={{ width: 3, height: 54, marginLeft: 4, background: T.amber, opacity: caretOn ? 1 : 0 }} />
        </div>
        <div
          style={{
            width: 92,
            height: 92,
            borderRadius: 46,
            background: T.amber,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            transform: `scale(${pressScale})`,
          }}
        >
          <svg width="42" height="42" viewBox="0 0 42 42">
            <path d="M6 21 H35 M25 10.5 L35.5 21 L25 31.5" fill="none" stroke={T.ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

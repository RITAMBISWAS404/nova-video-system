// Nova · Essay card
// For any reel about writing: essays, SOPs, personal statements. A document card, one line per row.
// Clichés get struck through (grey), the real moment gets the amber highlight.
// Strike at most once a video. 1080 x 1920 (9:16). Edit only cfg.
// 'at' is when the row appears, 'markAt' when its mark draws (seconds from item start).
export default function Graphic({ time, width, height }) {
  const cfg = {
    in: 0.2,
    out: 6.4, // null keeps it until the item ends
    top: 520,
    header: 'Common App · Personal essay',
    meta: 'Line 1 of 650 words',
    rows: [
      { text: 'Since childhood, I have been passionate about business.', at: 0.6, mark: 'strike', markAt: 1.6 },
      { text: 'Failure taught me resilience.', at: 1.9, mark: 'strike', markAt: 2.7 },
      { text: '“The scissors slipped. Ribbon spilled across the table.”', at: 3.3, mark: 'highlight', markAt: 4.2 },
    ],
  };

  const T = {
    amber: '#EFA022',
    white: '#FFFFFF',
    lead: '#7F7F7F',
    font: "'Host Grotesk', Inter, sans-serif",
  };
  const fr = (n) => n / 30;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const prog = (t0, dur) => clamp((time - t0) / dur);
  const easeOut = (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
  const easeIn = (x) => (x <= 0 ? 0 : Math.pow(2, 10 * x - 10));
  const mix = (a, b, k) => Math.round(a + (b - a) * k);

  const card = easeOut(prog(cfg.in, fr(18)));
  const leave = easeIn(prog(cfg.out == null ? Infinity : cfg.out, fr(9)));

  return (
    <div style={{ width, height, position: 'relative', fontFamily: T.font }}>
      <div
        style={{
          position: 'absolute',
          left: 88,
          top: cfg.top,
          width: 904,
          boxSizing: 'border-box',
          padding: '40px 56px 56px',
          borderRadius: 44,
          background: 'linear-gradient(180deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.02) 100%), rgba(14,14,14,0.72)',
          border: '1px solid rgba(255,255,255,0.15)',
          opacity: card * (1 - leave),
          transform: `translateY(${(1 - card) * 40 + leave * 24}px)`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 36 }}>
          {[0, 1, 2].map((k) => (
            <div key={k} style={{ width: 12, height: 12, borderRadius: 6, background: 'rgba(255,255,255,0.22)' }} />
          ))}
          <div style={{ marginLeft: 12, fontSize: 24, fontWeight: 500, color: T.lead, flex: 1 }}>{cfg.header}</div>
          {cfg.meta ? (
            <div style={{ fontSize: 20, color: T.lead, padding: '8px 16px', borderRadius: 999, background: 'rgba(255,255,255,0.05)' }}>
              {cfg.meta}
            </div>
          ) : null}
        </div>
        {cfg.rows.map((row, i) => {
          const e = easeOut(prog(row.at, fr(12)));
          const m = row.mark ? easeOut(prog(row.markAt, fr(row.mark === 'strike' ? 8 : 12))) : 0;
          const struck = row.mark === 'strike';
          const shade = struck ? mix(255, 127, m) : 255;
          return (
            <div key={i} style={{ display: 'flex', gap: 24, marginTop: i === 0 ? 0 : 28, overflow: 'hidden', paddingBottom: 6 }}>
              <div style={{ width: 28, fontSize: 24, color: T.lead, paddingTop: 12, opacity: e }}>{i + 1}</div>
              <div style={{ flex: 1, transform: `translateY(${(1 - e) * 110}%)`, opacity: e }}>
                <span
                  style={{
                    fontSize: 44,
                    lineHeight: '56px',
                    letterSpacing: '-0.03em',
                    color: `rgb(${shade},${shade},${shade})`,
                    backgroundImage: struck
                      ? 'linear-gradient(rgba(255,255,255,0.75), rgba(255,255,255,0.75))'
                      : 'linear-gradient(rgba(239,160,34,0.32), rgba(239,160,34,0.32))',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: struck ? '0 58%' : '0 50%',
                    backgroundSize: struck ? `${m * 100}% 3px` : `${m * 100}% 100%`,
                    WebkitBoxDecorationBreak: 'clone',
                    boxDecorationBreak: 'clone',
                    padding: struck ? 0 : '0 6px',
                    borderRadius: 8,
                  }}
                >
                  {row.text}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

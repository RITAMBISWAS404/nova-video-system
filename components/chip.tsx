// Nova · Chip
// Small labels: a category ('Success story'), a step ('Where it started') or the result ('Admitted').
// Two words where you can. Amber only for the result.
// 1080 x 1920 (9:16). Edit only cfg. kind: 'glass' | 'step' | 'amber'.
export default function Graphic({ time, width, height }) {
  const cfg = {
    in: 0.1,
    out: 2.6, // null keeps it until the item ends
    label: 'Success story',
    kind: 'glass',
    x: 88, // left edge, or the centre when align is 'center'
    y: 1150, // top edge
    align: 'left', // 'left' | 'center'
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

  const e = easeOut(prog(cfg.in, fr(8)));
  const l = easeIn(prog(cfg.out == null ? Infinity : cfg.out, fr(6)));
  const amber = cfg.kind === 'amber';
  const step = cfg.kind === 'step';
  const h = step ? 64 : 76;

  return (
    <div style={{ width, height, position: 'relative', fontFamily: T.font }}>
      <div
        style={{
          position: 'absolute',
          left: cfg.x,
          top: cfg.y,
          transform: `${cfg.align === 'center' ? 'translateX(-50%) ' : ''}scale(${(0.94 + 0.06 * e) * (1 - 0.04 * l)})`,
          transformOrigin: cfg.align === 'center' ? 'center center' : 'left center',
          opacity: e * (1 - l),
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          height: h,
          padding: step ? '0 26px' : '0 32px',
          borderRadius: 999,
          whiteSpace: 'nowrap',
          background: amber ? T.amber : T.glass,
          border: amber ? 'none' : '1px solid rgba(255,255,255,0.18)',
          boxShadow: amber ? '0 0 48px rgba(239,160,34,0.35)' : 'none',
          color: amber ? T.ink : T.white,
          fontSize: step ? 28 : 32,
          fontWeight: amber ? 600 : 500,
          letterSpacing: '-0.01em',
        }}
      >
        {amber ? <div style={{ width: 14, height: 14, borderRadius: 7, background: T.ink }} /> : null}
        {cfg.label}
      </div>
    </div>
  );
}

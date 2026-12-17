// Nova · Plate
// The Nova ground for scenes with no footage: near-black, one soft amber glow, fine grain.
// Optional dotted grid and series header for a running series ('ESSAY BREAKDOWN · SAANVI', '02 / 08').
// Put it on the lowest video track; graphics go on tracks above it.
// 1080 x 1920 (9:16). Edit only cfg.
export default function Graphic({ time, width, height }) {
  const cfg = {
    glow: 'bottom', // 'bottom' | 'top' | 'center' | 'none'
    grid: false, // dotted grid, for a series
    series: '', // e.g. 'ESSAY BREAKDOWN · SAANVI'
    count: '', // e.g. '02 / 08'
    progress: null, // 0 to 1 draws the progress slider under the header; null hides it
    grain: true,
  };

  const T = {
    amber: '#EFA022',
    ink: '#090909',
    meta: '#BFBFBF',
    lead: '#7F7F7F',
    font: "'Host Grotesk', Inter, sans-serif",
  };
  const glowAt = { bottom: '50% 100%', top: '80% 0%', center: '50% 45%' };
  const glow =
    cfg.glow === 'none'
      ? 'none'
      : `radial-gradient(ellipse 75% 42% at ${glowAt[cfg.glow]}, rgba(213,131,0,0.30) 0%, rgba(213,131,0,0.10) 45%, rgba(0,0,0,0) 100%)`;

  return (
    <div style={{ width, height, position: 'relative', overflow: 'hidden', background: T.ink, fontFamily: T.font }}>
      <div style={{ position: 'absolute', inset: 0, background: glow }} />
      {cfg.grid ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.10) 1.6px, rgba(255,255,255,0) 1.8px)',
            backgroundSize: '36px 36px',
            backgroundPosition: '18px 18px',
          }}
        />
      ) : null}
      {cfg.grain ? (
        <svg width={width} height={height} style={{ position: 'absolute', left: 0, top: 0, opacity: 0.07 }}>
          <filter id="novaGrain">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#novaGrain)" />
        </svg>
      ) : null}
      {cfg.series ? (
        <div
          style={{
            position: 'absolute',
            left: 88,
            right: 88,
            top: 290,
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 26,
            fontWeight: 500,
            letterSpacing: '0.12em',
            color: T.meta,
          }}
        >
          <div>{cfg.series}</div>
          <div style={{ color: T.lead, letterSpacing: '0.04em' }}>{cfg.count}</div>
        </div>
      ) : null}
      {cfg.progress == null ? null : (
        <div style={{ position: 'absolute', left: 88, right: 88, top: 350, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.12)' }}>
          <div style={{ width: `${cfg.progress * 100}%`, height: 4, borderRadius: 2, background: T.amber }} />
          <div
            style={{
              position: 'absolute',
              left: `${cfg.progress * 100}%`,
              top: 2,
              width: 18,
              height: 18,
              marginLeft: -9,
              marginTop: -9,
              borderRadius: 9,
              background: '#FFE3B0',
              boxShadow: '0 0 24px rgba(239,160,34,0.8)',
            }}
          />
        </div>
      )}
    </div>
  );
}

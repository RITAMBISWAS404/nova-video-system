// Nova · Plate
// The Nova ground for scenes with no footage: near-black, a low amber horizon light, fine grain.
// Optional series line for a running series ('Essay breakdown with Saanvi', '2 of 8') and a progress rail.
// Put it on the lowest video track; graphics go on tracks above it.
// 1080 x 1920 (9:16). Edit only cfg.
export default function Graphic({ time, width, height }) {
  const cfg = {
    light: 'horizon', // 'horizon' (amber, from below) | 'key' (soft white, from above) | 'none'
    series: '', // e.g. 'Essay breakdown with Saanvi'; sentence case, never capitals
    count: '', // e.g. '2 of 8'
    progress: null, // 0 to 1 draws the progress rail under the series line; null hides it
    grain: true,
  };

  const T = {
    amber: '#EFA022',
    ink: '#090909',
    meta: '#BFBFBF',
    lead: '#7F7F7F',
    font: "'Host Grotesk', Inter, sans-serif",
  };
  const light =
    cfg.light === 'horizon'
      ? 'radial-gradient(ellipse 70% 18% at 50% 103%, rgba(239,160,34,0.34) 0%, rgba(239,160,34,0.12) 38%, rgba(239,160,34,0) 72%)'
      : cfg.light === 'key'
        ? 'radial-gradient(ellipse 80% 40% at 50% -6%, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 70%)'
        : 'none';

  return (
    <div style={{ width, height, position: 'relative', overflow: 'hidden', background: T.ink, fontFamily: T.font }}>
      <div style={{ position: 'absolute', inset: 0, background: light }} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 90% 70% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.35) 100%)',
        }}
      />
      {cfg.grain ? (
        <svg width={width} height={height} style={{ position: 'absolute', left: 0, top: 0, opacity: 0.06 }}>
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
            top: 284,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            fontSize: 30,
            fontWeight: 500,
            letterSpacing: '-0.01em',
            color: T.meta,
          }}
        >
          <div>{cfg.series}</div>
          <div style={{ color: T.lead, fontVariantNumeric: 'tabular-nums' }}>{cfg.count}</div>
        </div>
      ) : null}
      {cfg.progress == null ? null : (
        <div style={{ position: 'absolute', left: 88, right: 88, top: 344, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.12)' }}>
          <div style={{ width: `${cfg.progress * 100}%`, height: 4, borderRadius: 2, background: T.amber }} />
          <div
            style={{
              position: 'absolute',
              left: `${cfg.progress * 100}%`,
              top: 2,
              width: 16,
              height: 16,
              marginLeft: -8,
              marginTop: -8,
              borderRadius: 8,
              background: '#FFE3B0',
              boxShadow: '0 0 20px rgba(239,160,34,0.7)',
            }}
          />
        </div>
      )}
    </div>
  );
}

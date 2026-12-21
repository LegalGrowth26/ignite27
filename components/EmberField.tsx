// Decorative smouldering fire for the postponement landing page: a
// glowing ember bed along the bottom edge and sparks drifting up.
// Pure CSS (keyframes in app/globals.css), no script, so it adds no
// JS weight. Hidden from assistive tech; reduced-motion users get the
// static glow with no sparks.

// Fixed spark layout so server and client render identically.
// left = % across, size = px, duration/delay = seconds, drift = px.
const SPARKS: ReadonlyArray<{
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
}> = [
  { left: 6, size: 3, duration: 9, delay: 0, drift: 24 },
  { left: 13, size: 2, duration: 12, delay: 3.5, drift: -18 },
  { left: 19, size: 4, duration: 10, delay: 6, drift: 30 },
  { left: 26, size: 2, duration: 14, delay: 1.5, drift: -26 },
  { left: 33, size: 3, duration: 11, delay: 8, drift: 16 },
  { left: 39, size: 2, duration: 13, delay: 4.5, drift: 34 },
  { left: 45, size: 4, duration: 9.5, delay: 2, drift: -22 },
  { left: 51, size: 3, duration: 12.5, delay: 7, drift: 20 },
  { left: 57, size: 2, duration: 10.5, delay: 5, drift: -30 },
  { left: 63, size: 3, duration: 14.5, delay: 0.8, drift: 26 },
  { left: 69, size: 4, duration: 11.5, delay: 9, drift: -16 },
  { left: 75, size: 2, duration: 9, delay: 3, drift: 22 },
  { left: 81, size: 3, duration: 13, delay: 6.5, drift: -28 },
  { left: 87, size: 2, duration: 10, delay: 1.2, drift: 18 },
  { left: 93, size: 3, duration: 12, delay: 7.8, drift: -20 },
];

export function EmberField() {
  return (
    <div aria-hidden="true" className="ember-field">
      <div className="ember-glow ember-glow-deep" />
      <div className="ember-glow ember-glow-mid" />
      <div className="ember-glow ember-glow-hot" />
      {SPARKS.map((s) => (
        <span
          key={s.left}
          className="ember-spark"
          style={
            {
              left: `${s.left}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
              "--ember-drift": `${s.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

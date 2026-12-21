// Decorative smouldering fire for the postponement landing page: a
// warm wash, a glowing ember bed, low flames along the bottom edge and
// sparks drifting up.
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
  { left: 2.4, size: 6, duration: 8.7, delay: 2.9, drift: -16 },
  { left: 4.7, size: 5, duration: 9.0, delay: 3.7, drift: 19 },
  { left: 8.0, size: 3, duration: 9.9, delay: 0.7, drift: -33 },
  { left: 12.7, size: 4, duration: 11.4, delay: 6.6, drift: 14 },
  { left: 16.1, size: 6, duration: 9.9, delay: 1.4, drift: 33 },
  { left: 18.9, size: 6, duration: 11.9, delay: 1.4, drift: 38 },
  { left: 21.4, size: 6, duration: 11.8, delay: 0.4, drift: -19 },
  { left: 25.1, size: 3, duration: 8.6, delay: 10.0, drift: -44 },
  { left: 28.8, size: 4, duration: 11.7, delay: 3.5, drift: 16 },
  { left: 31.3, size: 4, duration: 12.2, delay: 4.7, drift: -25 },
  { left: 34.3, size: 4, duration: 8.1, delay: 3.6, drift: -30 },
  { left: 37.8, size: 3, duration: 11.6, delay: 4.9, drift: -24 },
  { left: 41.3, size: 3, duration: 9.4, delay: 6.4, drift: 22 },
  { left: 45.7, size: 6, duration: 11.1, delay: 3.0, drift: 23 },
  { left: 48.4, size: 5, duration: 7.1, delay: 2.8, drift: 31 },
  { left: 51.8, size: 6, duration: 7.7, delay: 5.9, drift: 39 },
  { left: 54.2, size: 6, duration: 10.7, delay: 1.0, drift: 27 },
  { left: 58.9, size: 6, duration: 7.0, delay: 9.0, drift: 37 },
  { left: 60.4, size: 3, duration: 8.4, delay: 1.9, drift: 40 },
  { left: 64.6, size: 3, duration: 9.1, delay: 9.9, drift: -16 },
  { left: 69.1, size: 4, duration: 8.4, delay: 9.5, drift: 17 },
  { left: 70.9, size: 4, duration: 12.1, delay: 0.3, drift: 19 },
  { left: 74.4, size: 4, duration: 8.3, delay: 9.8, drift: 35 },
  { left: 77.4, size: 3, duration: 11.3, delay: 3.3, drift: -42 },
  { left: 80.8, size: 4, duration: 10.6, delay: 6.1, drift: -21 },
  { left: 84.6, size: 4, duration: 7.3, delay: 1.0, drift: -25 },
  { left: 89.1, size: 3, duration: 11.5, delay: 7.4, drift: -19 },
  { left: 92.4, size: 3, duration: 10.5, delay: 5.2, drift: 33 },
  { left: 93.6, size: 4, duration: 12.6, delay: 2.0, drift: 25 },
  { left: 97.6, size: 5, duration: 8.3, delay: 7.0, drift: -14 },
];

// Flame tongues along the bottom edge. left/width = %, height = vh,
// duration/delay = seconds. Uneven on purpose so they never sync.
const FLAMES: ReadonlyArray<{
  left: number;
  width: number;
  height: number;
  duration: number;
  delay: number;
}> = [
  { left: -4, width: 22, height: 30, duration: 3.4, delay: 0 },
  { left: 10, width: 18, height: 40, duration: 2.7, delay: -1.1 },
  { left: 22, width: 24, height: 34, duration: 3.9, delay: -0.4 },
  { left: 38, width: 20, height: 46, duration: 3.1, delay: -2.0 },
  { left: 52, width: 24, height: 36, duration: 2.9, delay: -0.8 },
  { left: 68, width: 18, height: 42, duration: 3.6, delay: -1.6 },
  { left: 80, width: 24, height: 32, duration: 3.2, delay: -0.2 },
];

export function EmberField() {
  return (
    <div aria-hidden="true" className="ember-field">
      <div className="ember-wash" />
      <div className="ember-glow ember-glow-deep" />
      <div className="ember-glow ember-glow-mid" />
      <div className="ember-glow ember-glow-hot" />
      {FLAMES.map((f) => (
        <span
          key={f.left}
          className="ember-flame"
          style={{
            left: `${f.left}%`,
            width: `${f.width}%`,
            height: `${f.height}vh`,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}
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

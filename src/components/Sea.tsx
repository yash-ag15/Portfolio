/** A wavy line across `width`, as an SVG path (period 120, amplitude `amp`). */
function wave(width: number, y: number, amp: number) {
  let d = `M0 ${y} Q30 ${y - amp} 60 ${y}`;
  for (let x = 120; x <= width; x += 60) d += ` T${x} ${y}`;
  return d;
}

/**
 * Two wave lines drifting sideways along the bottom of the landing page.
 * Purely decorative.
 */
export function Sea() {
  const W = 2880; // twice the viewBox width, so the waves loop seamlessly
  return (
    <div className="sea" aria-hidden="true">
      <svg className="sea-wave sea-wave-back" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path d={wave(W, 70, 10)} />
      </svg>


      <svg className="sea-wave sea-wave-front" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path d={wave(W, 86, 12)} />
      </svg>
    </div>
  );
}

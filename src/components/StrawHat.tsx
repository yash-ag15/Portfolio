/**
 * An original black-and-white straw hat illustration (a nod to One Piece,
 * not a copy of any official artwork). Drawn for a black background.
 */
export function StrawHat({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 130" aria-hidden="true">
      {/* Brim */}
      <ellipse cx="110" cy="88" rx="104" ry="30" fill="#fff" />
      {/* Woven rings on the brim */}
      <g fill="none" stroke="#000" strokeWidth="1.3" strokeDasharray="5 4" opacity="0.55">
        <ellipse cx="110" cy="88" rx="92" ry="25" />
        <ellipse cx="110" cy="88" rx="78" ry="20.5" />
      </g>
      {/* Crown */}
      <path d="M58 86C56 46 76 22 110 22s54 24 52 64c-15 7-35 10-52 10s-37-3-52-10Z" fill="#fff" />
      {/* Weave on the crown */}
      <g fill="none" stroke="#000" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.5">
        <path d="M70 46c24-7 56-7 80 0" />
        <path d="M64 58c28-7 64-7 92 0" />
      </g>
      {/* Band */}
      <path d="M59 70c16 7 34 10 51 10s35-3 51-10l1 14c-16 7-35 10-52 10s-36-3-51-10Z" fill="#000" />
      {/* Brim edge so the hat reads against black */}
      <ellipse cx="110" cy="88" rx="104" ry="30" fill="none" stroke="#000" strokeWidth="1" opacity="0.35" />
    </svg>
  );
}

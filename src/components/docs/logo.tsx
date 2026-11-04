// The THJ "comet" mark, inlined so the two outer trails and the moon follow the
// current text colour while the middle trail stays coral (one coral element per
// surface, per the brand kit). From ~/social/brand/thj-final/mark.svg.
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="THJ Security"
      fill="none"
    >
      <g strokeLinecap="round" strokeWidth={8}>
        <line x1="10" y1="38" x2="36" y2="38" stroke="currentColor" />
        <line x1="4" y1="50" x2="30" y2="50" stroke="#ff6b4a" />
        <line x1="14" y1="62" x2="36" y2="62" stroke="currentColor" />
      </g>
      <circle cx="64" cy="50" r="22" fill="currentColor" />
    </svg>
  );
}

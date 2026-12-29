export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" fill="none" stroke="currentColor" strokeWidth="4" className={className} aria-hidden="true">
      <path d="M8 34V6h8a14 14 0 0 1 0 28z" />
      <path d="M56 10c-3-5-18-6-18 3 0 9 18 6 18 15 0 9-16 8-20 2" />
    </svg>
  );
}

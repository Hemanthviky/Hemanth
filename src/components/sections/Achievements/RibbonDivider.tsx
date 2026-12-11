/** Small flourish rule between a record's headline and its body copy — the
 * printer's ornament an old journal uses instead of a plain horizontal line. */
export function RibbonDivider() {
  return (
    <div aria-hidden className="flex items-center gap-3 text-[var(--cp-maroon)]/60">
      <span className="h-px flex-1 bg-current" />
      <svg width="18" height="12" viewBox="0 0 18 12" fill="none" className="shrink-0">
        <path
          d="M0 6h5m8 0h5M9 1l2 5-2 5-2-5 2-5Z"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinejoin="round"
          fill="currentColor"
          fillOpacity="0.25"
        />
      </svg>
      <span className="h-px flex-1 bg-current" />
    </div>
  );
}

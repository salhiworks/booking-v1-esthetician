/** The studio's mark: a fine ring with a small peach light inside it. Abstract and decorative. */
export function BrandMark({ className = 'h-8 w-8', onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="27" fill="none" stroke={onDark ? '#FAF8F5' : '#6B5A50'} strokeWidth="3" />
      <circle cx="41" cy="23" r="8.5" fill="#E8B9A0" />
    </svg>
  )
}

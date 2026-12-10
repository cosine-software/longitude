export function Arrow({
  direction = 'right'
}: {
  direction?: 'left' | 'right' | 'down'
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={{
        transform: `rotate(${direction === 'left' ? 180 : direction === 'down' ? 90 : 0}deg)`
      }}
    >
      <path
        d="M4 12h15m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Compass() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="1" />
      <path d="m22 10-4 8-8 4 4-8 8-4Z" fill="currentColor" />
      <path d="m14 14 4 4" stroke="var(--paper)" strokeWidth="1" />
    </svg>
  )
}

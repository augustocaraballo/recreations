// The flag of Chile, 24 × 16. A gray ring keeps the white band visible on white.
export function ChileFlag() {
  return (
    <svg width="24" height="16" viewBox="0 0 3 2" className="shrink-0 ring-1 ring-gray-3" aria-hidden>
      <rect width="3" height="2" fill="#D52B1E" />
      <rect width="3" height="1" fill="#FFFFFF" />
      <rect width="1" height="1" fill="#0039A6" />
      <polygon
        fill="#FFFFFF"
        points="0.500,0.250 0.556,0.423 0.738,0.423 0.591,0.530 0.647,0.702 0.500,0.596 0.353,0.702 0.409,0.530 0.262,0.423 0.444,0.423"
      />
    </svg>
  )
}

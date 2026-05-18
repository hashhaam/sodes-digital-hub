export function CircuitBg({ opacity = 0.08 }: { opacity?: number }) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ opacity }}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern id="circuit" width="80" height="80" patternUnits="userSpaceOnUse">
          <path
            d="M 0 40 L 30 40 L 30 10 L 60 10 L 60 70 L 80 70 M 40 80 L 40 50 L 70 50"
            stroke="#1E9BFF"
            strokeWidth="1"
            fill="none"
          />
          <circle cx="30" cy="40" r="2" fill="#D4A017" />
          <circle cx="60" cy="10" r="2" fill="#1E9BFF" />
          <circle cx="40" cy="50" r="2" fill="#D4A017" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#circuit)" />
    </svg>
  );
}

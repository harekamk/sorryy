export function InfinityMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 56"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="infStroke" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#d94b6a" />
          <stop offset="50%" stopColor="#e8a84a" />
          <stop offset="100%" stopColor="#d94b6a" />
        </linearGradient>
      </defs>
      {/* Subtle base infinity track */}
      <path
        d="M36 28 C36 13 55 13 70 28 C85 43 104 43 104 28 C104 13 85 13 70 28 C55 43 36 43 36 28 Z"
        stroke="#f0cfd2"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Animated shimmering rose-gold trace */}
      <path
        d="M36 28 C36 13 55 13 70 28 C85 43 104 43 104 28 C104 13 85 13 70 28 C55 43 36 43 36 28 Z"
        stroke="url(#infStroke)"
        strokeWidth="4.5"
        strokeLinecap="round"
        className="animate-infinity-trace"
      />
    </svg>
  );
}

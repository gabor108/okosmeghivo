export function BotanicalDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-sage/40" />
      <svg
        width="56"
        height="28"
        viewBox="0 0 56 28"
        fill="none"
        className="shrink-0"
      >
        {/* left leaf sprig */}
        <g className="text-forest" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" fill="none">
          <path d="M2 14 Q 10 14, 18 14" opacity="0.7" />
          <path d="M6 14 Q 7 10, 10 9" />
          <path d="M10 14 Q 11 18, 14 19" />
        </g>
        <g className="text-forest" fill="currentColor" opacity="0.85">
          <ellipse cx="9" cy="9" rx="2.6" ry="1.1" transform="rotate(-30 9 9)" />
          <ellipse cx="13" cy="19" rx="2.6" ry="1.1" transform="rotate(25 13 19)" />
          <ellipse cx="16" cy="11" rx="2.4" ry="1" transform="rotate(-10 16 11)" />
        </g>

        {/* central flower */}
        <g transform="translate(28 14)">
          <circle r="3.6" className="text-gold" fill="currentColor" opacity="0.25" />
          <g className="text-gold" fill="currentColor">
            <ellipse cx="0" cy="-2.4" rx="1.3" ry="2.2" />
            <ellipse cx="2.3" cy="-1" rx="1.3" ry="2.2" transform="rotate(72 2.3 -1)" />
            <ellipse cx="1.4" cy="2" rx="1.3" ry="2.2" transform="rotate(144 1.4 2)" />
            <ellipse cx="-1.4" cy="2" rx="1.3" ry="2.2" transform="rotate(216 -1.4 2)" />
            <ellipse cx="-2.3" cy="-1" rx="1.3" ry="2.2" transform="rotate(288 -2.3 -1)" />
          </g>
          <circle r="1" className="text-forest-deep" fill="currentColor" />
        </g>

        {/* right leaf sprig (mirrored) */}
        <g className="text-forest" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" fill="none">
          <path d="M38 14 Q 46 14, 54 14" opacity="0.7" />
          <path d="M50 14 Q 49 10, 46 9" />
          <path d="M46 14 Q 45 18, 42 19" />
        </g>
        <g className="text-forest" fill="currentColor" opacity="0.85">
          <ellipse cx="47" cy="9" rx="2.6" ry="1.1" transform="rotate(30 47 9)" />
          <ellipse cx="43" cy="19" rx="2.6" ry="1.1" transform="rotate(-25 43 19)" />
          <ellipse cx="40" cy="11" rx="2.4" ry="1" transform="rotate(10 40 11)" />
        </g>
      </svg>
      <span className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-sage/40" />
    </div>
  );
}

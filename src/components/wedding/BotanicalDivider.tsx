export function BotanicalDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-4 text-sage ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-border" />
      <svg
        width="48"
        height="20"
        viewBox="0 0 48 20"
        fill="none"
        className="text-forest opacity-70"
      >
        <path
          d="M2 10 Q 10 2, 18 10 T 30 10"
          stroke="currentColor"
          strokeWidth="0.8"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="6" cy="10" rx="3.5" ry="1.4" fill="currentColor" opacity="0.55" transform="rotate(-25 6 10)" />
        <ellipse cx="14" cy="6" rx="3.5" ry="1.4" fill="currentColor" opacity="0.55" transform="rotate(25 14 6)" />
        <ellipse cx="22" cy="14" rx="3.5" ry="1.4" fill="currentColor" opacity="0.55" transform="rotate(-25 22 14)" />
        <circle cx="36" cy="10" r="1.4" fill="currentColor" />
        <ellipse cx="42" cy="10" rx="3.5" ry="1.4" fill="currentColor" opacity="0.55" transform="rotate(15 42 10)" />
      </svg>
      <span className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-border" />
    </div>
  );
}

export function BotanicalDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-4 text-sage ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-border" />
      <span className="size-1.5 rounded-full bg-gold" />
      <span className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-border" />
    </div>
  );
}

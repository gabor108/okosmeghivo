import botanical from "@/assets/wedding-botanical.jpg";
import { BotanicalDivider } from "./BotanicalDivider";

interface WeddingHeroProps {
  guestName?: string;
  brideName: string;
  groomName: string;
  date: string;
  location: string;
}

export function WeddingHero({
  guestName,
  brideName,
  groomName,
  date,
  location,
}: WeddingHeroProps) {
  return (
    <header className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: `url(${botanical})`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
        style={{
          background:
            "linear-gradient(to bottom, transparent, var(--color-background))",
        }}
        aria-hidden="true"
      />

      <div className="relative px-6 pt-20 pb-16 text-center sm:pt-28 sm:pb-24">
        {guestName && (
          <p className="eyebrow mb-6 animate-in fade-in slide-in-from-bottom-2 duration-700">
            Kedves {guestName}
          </p>
        )}

        <p className="font-serif text-sm italic text-sage tracking-wide mb-3">
          Szeretettel meghívunk
        </p>

        <h1 className="font-serif text-foreground leading-[0.95] tracking-tight">
          <span className="block text-5xl sm:text-7xl font-medium">
            {brideName}
          </span>
          <span className="block my-3 text-2xl sm:text-3xl italic text-sage font-normal">
            &amp;
          </span>
          <span className="block text-5xl sm:text-7xl font-medium">
            {groomName}
          </span>
        </h1>

        <p className="mt-8 font-serif italic text-foreground/70 max-w-md mx-auto">
          esküvői szertartására
        </p>

        <div className="mt-10 max-w-xs mx-auto">
          <BotanicalDivider />
        </div>

        <div className="mt-8 space-y-1.5">
          <p className="eyebrow text-foreground/60">{date}</p>
          <p className="font-serif text-lg text-foreground/80">{location}</p>
        </div>
      </div>
    </header>
  );
}

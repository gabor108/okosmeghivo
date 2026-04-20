import cover from "@/assets/wedding-cover.jpg";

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
      <div className="relative mx-auto max-w-[520px] px-4 pt-6 sm:pt-10">
        {/* Cover artwork with names centered in the floral wreath */}
        <div className="relative aspect-[9/16] w-full">
          <img
            src={cover}
            alt="Virágkoszorú Réka és Tibi esküvői meghívóján"
            className="absolute inset-0 h-full w-full object-cover rounded-[2rem]"
            width={1080}
            height={1920}
          />

          {/* Names inside the floral circle */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center text-center px-8 -translate-y-[6%] animate-in fade-in zoom-in-95 duration-1000">
              {guestName && (
                <p className="eyebrow mb-3 text-sage">Kedves {guestName}</p>
              )}
              <p className="font-serif text-xs sm:text-sm italic text-sage tracking-wide">
                szeretettel várunk
              </p>
              <h1 className="mt-3 font-serif leading-[0.9] text-forest-deep">
                <span className="block text-[clamp(2.5rem,11vw,4.5rem)] font-medium">
                  {brideName}
                </span>
                <span
                  className="block my-1 font-serif italic text-sage"
                  style={{ fontSize: "clamp(1.25rem, 5vw, 1.75rem)" }}
                >
                  &amp;
                </span>
                <span className="block text-[clamp(2.5rem,11vw,4.5rem)] font-medium">
                  {groomName}
                </span>
              </h1>

              <div className="mt-4 flex items-center gap-2 text-sage">
                <span className="h-px w-8 bg-sage/50" />
                <span className="text-[10px] tracking-[0.3em] uppercase">
                  {date}
                </span>
                <span className="h-px w-8 bg-sage/50" />
              </div>

              <p className="mt-2 font-serif italic text-sm text-foreground/70">
                {location}
              </p>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="mt-8 flex flex-col items-center gap-2 text-sage">
          <span className="eyebrow text-sage/80">Görgess tovább</span>
          <svg
            width="18"
            height="24"
            viewBox="0 0 18 24"
            fill="none"
            className="animate-bounce"
            aria-hidden="true"
          >
            <path
              d="M9 4v14m0 0l-6-6m6 6l6-6"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </header>
  );
}

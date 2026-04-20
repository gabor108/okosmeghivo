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
}: WeddingHeroProps) {
  return (
    <header className="relative overflow-hidden bg-cream">
      {/* Drifting petals around the hero */}
      <FloatingPetals />

      <div className="relative mx-auto max-w-[680px] px-3 pt-4 sm:pt-8">
        {/* Cover artwork with names centered in the floral wreath */}
        <div className="relative aspect-[4/5] sm:aspect-[9/13] w-full">
          <img
            src={cover}
            alt="Virágkoszorú Réka és Tibi esküvői meghívóján"
            className="absolute inset-0 h-full w-full object-cover rounded-[2rem] animate-hero-float"
            width={1080}
            height={1920}
          />

          {/* Names inside the floral circle */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="flex flex-col items-center text-center px-6 -translate-y-[4%] animate-in fade-in zoom-in-95 duration-1000">
              {guestName && (
                <p className="eyebrow mb-3 text-sage">Kedves {guestName}</p>
              )}
              <p className="font-serif text-xs sm:text-sm italic text-sage tracking-wide">
                szeretettel várunk
              </p>
              <h1 className="mt-3 font-serif leading-[0.9] text-forest-deep">
                <span className="block text-[clamp(2.75rem,12vw,5.5rem)] font-medium">
                  {brideName}
                </span>
                <span
                  className="block my-1 font-serif italic text-sage"
                  style={{ fontSize: "clamp(1.5rem, 5.5vw, 2rem)" }}
                >
                  &amp;
                </span>
                <span className="block text-[clamp(2.75rem,12vw,5.5rem)] font-medium">
                  {groomName}
                </span>
              </h1>

              <div className="mt-6 flex items-center gap-3 text-forest-deep">
                <span className="h-px w-10 bg-forest-deep/40" />
                <span className="font-serif text-[clamp(1rem,3.6vw,1.5rem)] tracking-[0.18em] uppercase">
                  {date}
                </span>
                <span className="h-px w-10 bg-forest-deep/40" />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="mt-6 flex flex-col items-center gap-2 text-sage">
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

/* Decorative drifting petals & leaves – each one animated individually */
function FloatingPetals() {
  const petals = [
    { left: "6%",  delay: "0s",   dur: "16s", scale: 0.9,  type: "leaf",  color: "text-forest/40" },
    { left: "18%", delay: "5s",   dur: "20s", scale: 0.6,  type: "petal", color: "text-gold/60" },
    { left: "32%", delay: "10s",  dur: "18s", scale: 1,    type: "leaf",  color: "text-sage/50" },
    { left: "48%", delay: "2s",   dur: "22s", scale: 0.7,  type: "petal", color: "text-gold/50" },
    { left: "62%", delay: "7s",   dur: "17s", scale: 0.8,  type: "leaf",  color: "text-forest/35" },
    { left: "78%", delay: "12s",  dur: "21s", scale: 0.55, type: "petal", color: "text-gold/55" },
    { left: "90%", delay: "3s",   dur: "19s", scale: 0.85, type: "leaf",  color: "text-sage/45" },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {petals.map((p, i) => (
        <span
          key={i}
          className={`absolute top-0 ${p.color} ${i % 2 === 0 ? "animate-petal-1" : "animate-petal-2"}`}
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.dur,
          }}
        >
          <span
            className="block animate-petal-sway"
            style={{ transform: `scale(${p.scale})` }}
          >
            {p.type === "leaf" ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C7 6 4 10 4 14c0 4 3 7 8 8 5-1 8-4 8-8 0-4-3-8-8-12z" opacity="0.85" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 3c2 3 5 4 5 8s-3 6-5 6-5-2-5-6 3-5 5-8z" />
              </svg>
            )}
          </span>
        </span>
      ))}
    </div>
  );
}

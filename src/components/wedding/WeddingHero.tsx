import cover from "@/assets/wedding-cover.jpg";
import sprig1 from "@/assets/sprig-1.png";
import sprig2 from "@/assets/sprig-2.png";
import sprig3 from "@/assets/sprig-3.png";

interface WeddingHeroProps {
  guestName?: string;
  brideName: string;
  groomName: string;
  date: string;
  location: string;
}

const PETALS = [
  { left: "6%",  delay: "0s",  dur: "16s", scale: 0.9,  type: "leaf"  as const, color: "text-forest/40" },
  { left: "18%", delay: "5s",  dur: "20s", scale: 0.6,  type: "petal" as const, color: "text-gold/60" },
  { left: "32%", delay: "10s", dur: "18s", scale: 1,    type: "leaf"  as const, color: "text-sage/50" },
  { left: "48%", delay: "2s",  dur: "22s", scale: 0.7,  type: "petal" as const, color: "text-gold/50" },
  { left: "62%", delay: "7s",  dur: "17s", scale: 0.8,  type: "leaf"  as const, color: "text-forest/35" },
  { left: "78%", delay: "12s", dur: "21s", scale: 0.55, type: "petal" as const, color: "text-gold/55" },
  { left: "90%", delay: "3s",  dur: "19s", scale: 0.85, type: "leaf"  as const, color: "text-sage/45" },
];

function FloatingPetals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {PETALS.map((p, i) => (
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

      <div className="relative mx-auto max-w-[680px] lg:max-w-[760px] px-3 sm:px-4 pt-4 sm:pt-8 lg:pt-12">
        {/* Cover artwork with names centered in the floral wreath */}
        <div className="relative aspect-[4/5] sm:aspect-[9/13] lg:aspect-[4/5] w-full">
          <img
            src={cover}
            alt="Virágkoszorú Réka és Tibi esküvői meghívóján"
            className="absolute inset-0 h-full w-full object-cover rounded-[2rem] animate-hero-float"
            width={1080}
            height={1920}
          />

          {/* Individually animated flower sprigs layered over the cover */}
          <img
            src={sprig1}
            aria-hidden="true"
            className="pointer-events-none absolute -top-4 -left-3 w-24 sm:w-32 opacity-90 animate-sprig-a drop-shadow-sm"
            alt=""
          />
          <img
            src={sprig3}
            aria-hidden="true"
            className="pointer-events-none absolute top-6 -right-4 w-20 sm:w-28 opacity-90 animate-sprig-b drop-shadow-sm"
            alt=""
          />
          <img
            src={sprig2}
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 left-4 w-16 sm:w-20 opacity-95 animate-sprig-c drop-shadow-sm"
            alt=""
          />
          <img
            src={sprig2}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-6 w-12 sm:w-16 opacity-90 animate-sprig-spin drop-shadow-sm"
            alt=""
          />

          {/* Names + date inside the floral circle */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="flex flex-col items-center text-center px-6 -translate-y-[4%] animate-in fade-in zoom-in-95 duration-1000">
              {guestName && (
                <p className="eyebrow mb-2 text-sage">Kedves {guestName}</p>
              )}
              <p className="font-serif text-xs sm:text-sm italic text-sage tracking-wide">
                szeretettel várunk
              </p>
              <h1 className="mt-2 font-serif leading-[0.9] text-forest-deep">
                <span className="block text-[clamp(2.5rem,11vw,5rem)] font-medium">
                  {brideName}
                </span>
                <span
                  className="block my-1 font-serif italic text-sage"
                  style={{ fontSize: "clamp(1.4rem, 5vw, 1.9rem)" }}
                >
                  &amp;
                </span>
                <span className="block text-[clamp(2.5rem,11vw,5rem)] font-medium">
                  {groomName}
                </span>
              </h1>

              {/* Date inside the wreath, below the names */}
              <div className="mt-3 flex items-center gap-2 text-forest-deep">
                <span className="h-px w-6 sm:w-10 bg-forest-deep/40" />
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-sage" aria-hidden="true">
                  <path d="M12 3c1.5 2.5 4 3.5 4 6.5S13.5 15 12 15s-4-2.5-4-5.5S10.5 5.5 12 3z" fill="currentColor" opacity="0.7" />
                </svg>
                <span className="h-px w-6 sm:w-10 bg-forest-deep/40" />
              </div>
              <p className="mt-2 font-serif text-[clamp(0.85rem,3.2vw,1.2rem)] tracking-[0.2em] uppercase text-forest-deep">
                {date}
              </p>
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

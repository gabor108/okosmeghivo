import { BotanicalDivider } from "./BotanicalDivider";

interface Venue {
  name: string;
  city: string;
  mapsQuery: string;
}

const venues: Venue[] = [
  {
    name: "Sarlós Boldogasszony Templom",
    city: "Topolya",
    mapsQuery: "Sarlós Boldogasszony templom, Topolya, Szerbia",
  },
  {
    name: "Topolyai Múzeum",
    city: "Topolya",
    mapsQuery: "Topolyai Múzeum, Topolya, Szerbia",
  },
  {
    name: "Kátai Tanya",
    city: "Mali Iđoš (Kishegyes)",
    mapsQuery: "Kátai Tanya, Mali Iđoš, Szerbia",
  },
];

export function VenuesSection() {
  return (
    <section className="px-6 py-24">
      <div className="max-w-2xl mx-auto">
        <div className="text-center">
          <h2 className="font-serif text-5xl sm:text-6xl text-foreground italic">
            Helyszínek
          </h2>
          <div className="mt-8 max-w-[160px] mx-auto">
            <BotanicalDivider />
          </div>
        </div>

        <div className="mt-14 space-y-6">
          {venues.map((venue) => (
            <article
              key={venue.name}
              className="rounded-2xl bg-card px-6 py-10 text-center transition-transform hover:-translate-y-0.5"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sage-soft/60">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-forest"
                  aria-hidden="true"
                >
                  <path d="M12 22s7-7.5 7-13a7 7 0 0 0-14 0c0 5.5 7 13 7 13z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </div>

              <h3 className="mt-5 eyebrow text-forest text-sm">
                {venue.name}
              </h3>
              <p className="mt-3 font-serif text-xl text-foreground/85">
                {venue.city}
              </p>

              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(venue.mapsQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase font-medium text-forest border-b border-gold pb-1 hover:text-forest-deep hover:border-forest transition-colors"
              >
                Útvonaltervezés
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

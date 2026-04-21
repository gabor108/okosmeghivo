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
    <section className="px-5 sm:px-6 py-20 sm:py-24">
      <div className="max-w-2xl lg:max-w-6xl mx-auto">
        <div className="text-center">
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-foreground italic">
            Helyszínek
          </h2>
          <div className="mt-8 max-w-[160px] mx-auto">
            <BotanicalDivider />
          </div>
        </div>

        <div className="mt-12 sm:mt-14 grid gap-5 sm:grid-cols-1 lg:grid-cols-3 lg:gap-6">
          {venues.map((venue, idx) => (
            <article
              key={venue.name}
              className="group relative overflow-hidden rounded-3xl bg-card p-6 sm:p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl border border-sage-soft/60"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              {/* subtle gradient corner accent */}
              <div
                className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-90"
                style={{
                  background:
                    "radial-gradient(circle, oklch(0.92 0.025 150 / 0.9), transparent 70%)",
                }}
                aria-hidden="true"
              />

              <div className="relative flex items-center gap-5">
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-cream"
                  style={{ background: "var(--gradient-forest)" }}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 22s7-7.5 7-13a7 7 0 0 0-14 0c0 5.5 7 13 7 13z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                </div>

                <div className="flex-1 min-w-0 text-left">
                  <p className="eyebrow text-sage text-[0.65rem]">
                    0{idx + 1} · Helyszín
                  </p>
                  <h3 className="mt-1 font-serif text-2xl text-foreground leading-tight">
                    {venue.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {venue.city}
                  </p>
                </div>
              </div>

              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(venue.mapsQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-6 inline-flex w-full items-center justify-between gap-2 rounded-xl bg-sage-soft/50 px-5 py-3 text-sm font-medium text-forest-deep hover:bg-sage-soft transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18M3 12h18" />
                  </svg>
                  Útvonaltervezés
                </span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

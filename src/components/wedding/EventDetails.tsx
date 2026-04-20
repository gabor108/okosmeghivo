import { BotanicalDivider } from "./BotanicalDivider";

interface EventItem {
  time: string;
  title: string;
  description?: string;
}

const program: EventItem[] = [
  { time: "15:00", title: "Vendégvárás", description: "Pezsgős köszöntő" },
  { time: "16:00", title: "Szertartás" },
  { time: "17:30", title: "Csoportkép & koccintás" },
  { time: "18:30", title: "Vacsora" },
  { time: "21:00", title: "Nyitótánc & mulatság" },
];

export function EventDetails() {
  return (
    <section className="px-6 py-20 sm:py-24">
      <div className="max-w-2xl mx-auto">
        <div className="text-center">
          <p className="eyebrow">A nagy nap</p>
          <h2 className="font-serif text-4xl sm:text-5xl mt-3 text-foreground">
            Részletek
          </h2>
          <div className="mt-8 max-w-[200px] mx-auto">
            <BotanicalDivider />
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <DetailCard title="Helyszín" lines={["Kúria Étterem", "Balatonfüred", "Petőfi Sándor utca 12."]} />
          <DetailCard title="Időpont" lines={["2025. szeptember 13.", "Szombat", "15:00-tól"]} />
          <DetailCard title="Dress code" lines={["Elegáns", "Földszínek, sage, krém", "kerüld a fehéret"]} />
          <DetailCard title="Visszajelzés" lines={["Kérjük, jelezz vissza", "legkésőbb", "2025. augusztus 1-ig"]} />
        </div>

        <div className="mt-16">
          <p className="eyebrow text-center">A nap menete</p>
          <h3 className="font-serif text-3xl text-center mt-3 text-foreground">
            Program
          </h3>

          <ol className="mt-10 relative border-l border-border ml-4 sm:ml-8 space-y-8 pl-8">
            {program.map((item, i) => (
              <li key={i} className="relative">
                <span className="absolute -left-[37px] top-1.5 flex h-3 w-3 items-center justify-center">
                  <span className="absolute inline-flex h-3 w-3 rounded-full bg-sage/30" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-forest" />
                </span>
                <p className="font-serif text-2xl text-forest">{item.time}</p>
                <p className="mt-1 text-foreground/85">{item.title}</p>
                {item.description && (
                  <p className="text-sm text-muted-foreground italic">
                    {item.description}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function DetailCard({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div
      className="rounded-2xl bg-card p-7 text-center"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      <p className="eyebrow">{title}</p>
      <div className="mt-4 space-y-1">
        {lines.map((l, i) => (
          <p
            key={i}
            className={
              i === 0
                ? "font-serif text-xl text-foreground"
                : "text-sm text-muted-foreground"
            }
          >
            {l}
          </p>
        ))}
      </div>
    </div>
  );
}

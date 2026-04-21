import { useEffect, useRef, useState } from "react";

interface ProgramItem {
  time: string;
  title: string;
  description: string;
  icon: "ceremony" | "civil" | "drinks" | "dinner" | "cake" | "dance";
}

const program: ProgramItem[] = [
  {
    time: "15:30",
    title: "Szertartás",
    description: "A topolyai Sarlós Boldogasszony templomban.",
    icon: "ceremony",
  },
  {
    time: "16:30",
    title: "Polgári",
    description: "A topolyai múzeumban.",
    icon: "civil",
  },
  {
    time: "18:00",
    title: "Vendégvárás",
    description: "A Kátai tanyán, gyülekező.",
    icon: "drinks",
  },
  {
    time: "19:30",
    title: "Vacsora",
    description: "Ünnepi vacsora és mulatság.",
    icon: "dinner",
  },
  {
    time: "23:00",
    title: "Torta",
    description: "Az esküvői torta felvágása.",
    icon: "cake",
  },
  {
    time: "00:00",
    title: "Menyasszonytánc",
    description: "Tánc hajnalig!",
    icon: "dance",
  },
];

export function ProgramTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    const isHorizontal = () =>
      typeof window !== "undefined" && window.innerWidth >= 1024;

    const handleScroll = () => {
      const horizontal = isHorizontal();
      const anchor = horizontal
        ? window.innerWidth * 0.5
        : window.innerHeight * 0.45;
      let bestIdx = 0;
      let bestDist = Infinity;
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = horizontal
          ? rect.left + rect.width / 2
          : rect.top + rect.height / 2;
        const dist = Math.abs(center - anchor);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      });
      setActiveIndex(bestIdx);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section
      className="relative py-20 sm:py-28 lg:py-32 overflow-hidden"
      style={{
        background:
          "linear-gradient(165deg, oklch(0.32 0.06 155), oklch(0.22 0.05 158) 60%, oklch(0.18 0.045 158))",
      }}
    >
      {/* Subtle radial glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 30% 20%, oklch(0.45 0.08 155 / 0.4), transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div className="relative px-5 sm:px-6 max-w-2xl lg:max-w-7xl mx-auto">
        <div className="text-center">
          <p className="eyebrow text-sage">A nagy nap</p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl mt-3 text-cream italic">
            Programja
          </h2>
        </div>

        {/* ============== MOBILE / TABLET — vertical timeline ============== */}
        <ol className="mt-14 sm:mt-16 relative space-y-12 sm:space-y-14 lg:hidden">
          {/* vertical line — sits behind the icons */}
          <span
            className="absolute left-7 top-3 bottom-3 w-px bg-sage/25 z-0"
            aria-hidden="true"
          />

          {program.map((item, i) => {
            const active = i === activeIndex;
            return (
              <li
                key={i}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className="relative pl-20"
              >
                <div
                  className={`absolute left-0 top-0 z-10 flex h-14 w-14 items-center justify-center rounded-full border transition-all duration-500 ${
                    active
                      ? "border-gold scale-110 shadow-[0_0_24px_oklch(0.72_0.11_75/0.35)]"
                      : "border-sage/50"
                  }`}
                  style={{
                    background: active
                      ? "linear-gradient(165deg, oklch(0.30 0.06 155), oklch(0.18 0.045 158))"
                      : "linear-gradient(165deg, oklch(0.26 0.055 158), oklch(0.18 0.045 158))",
                    color: active ? "var(--gold)" : "oklch(0.78 0.04 155)",
                  }}
                  aria-label={`${item.time} ${item.title}`}
                >
                  <ProgramIcon name={item.icon} />
                  {active && (
                    <span className="absolute inset-0 rounded-full border border-gold/40 animate-ping" />
                  )}
                </div>

                <div
                  className={`pt-1 transition-all duration-500 ${
                    active ? "opacity-100 translate-x-0" : "opacity-70"
                  }`}
                >
                  <p
                    className={`font-serif text-3xl sm:text-4xl tabular-nums transition-colors ${
                      active ? "text-cream" : "text-cream/85"
                    }`}
                  >
                    {item.time}
                  </p>
                  <p
                    className={`mt-1 eyebrow transition-colors ${
                      active ? "text-gold" : "text-sage"
                    }`}
                  >
                    {item.title}
                  </p>
                  <p className="mt-3 text-cream/70 leading-relaxed max-w-sm">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        {/* ============== DESKTOP — horizontal timeline ============== */}
        <ol className="hidden lg:grid mt-20 relative grid-cols-6 gap-6">
          {/* horizontal line — sits behind the icons */}
          <span
            className="absolute left-8 right-8 top-7 h-px bg-sage/25 z-0"
            aria-hidden="true"
          />

          {program.map((item, i) => {
            const active = i === activeIndex;
            return (
              <li
                key={i}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className="relative flex flex-col items-center text-center px-2"
              >
                <div
                  className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border transition-all duration-500 ${
                    active
                      ? "border-gold scale-110 shadow-[0_0_24px_oklch(0.72_0.11_75/0.35)]"
                      : "border-sage/50"
                  }`}
                  style={{
                    background: active
                      ? "linear-gradient(165deg, oklch(0.30 0.06 155), oklch(0.18 0.045 158))"
                      : "linear-gradient(165deg, oklch(0.26 0.055 158), oklch(0.18 0.045 158))",
                    color: active ? "var(--gold)" : "oklch(0.78 0.04 155)",
                  }}
                  aria-label={`${item.time} ${item.title}`}
                >
                  <ProgramIcon name={item.icon} />
                  {active && (
                    <span className="absolute inset-0 rounded-full border border-gold/40 animate-ping" />
                  )}
                </div>

                <div
                  className={`mt-6 transition-all duration-500 ${
                    active ? "opacity-100" : "opacity-70"
                  }`}
                >
                  <p
                    className={`font-serif text-3xl xl:text-4xl tabular-nums transition-colors ${
                      active ? "text-cream" : "text-cream/85"
                    }`}
                  >
                    {item.time}
                  </p>
                  <p
                    className={`mt-1 eyebrow transition-colors ${
                      active ? "text-gold" : "text-sage"
                    }`}
                  >
                    {item.title}
                  </p>
                  <p className="mt-3 text-sm text-cream/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function ProgramIcon({ name }: { name: ProgramItem["icon"] }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (name) {
    case "ceremony":
      return (
        <svg {...common}>
          <path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z" />
        </svg>
      );
    case "civil":
      return (
        <svg {...common}>
          <path d="M4 5h6a3 3 0 0 1 2 1 3 3 0 0 1 2-1h6v13h-6a3 3 0 0 0-2 1 3 3 0 0 0-2-1H4z" />
          <path d="M12 6v13" />
        </svg>
      );
    case "drinks":
      return (
        <svg {...common}>
          <path d="M6 3h12l-1 7a5 5 0 0 1-5 5 5 5 0 0 1-5-5z" />
          <path d="M12 15v6M9 21h6" />
        </svg>
      );
    case "dinner":
      return (
        <svg {...common}>
          <path d="M7 3v8a2 2 0 0 0 2 2v8M9 3v6M5 3v6M17 3c-1 2-2 4-2 7v3h2v8" />
        </svg>
      );
    case "cake":
      return (
        <svg {...common}>
          <path d="M4 21V13h16v8M4 17h16M12 6V3M9 9c0-1.5 1.5-1.5 1.5-3M14 9c0-1.5 1.5-1.5 1.5-3" />
        </svg>
      );
    case "dance":
      return (
        <svg {...common}>
          <circle cx="9" cy="5" r="2" />
          <path d="M9 7v6l-2 8M9 13l3 2M16 21l-2-9 4-1V8a3 3 0 0 0-3-3" />
        </svg>
      );
  }
}

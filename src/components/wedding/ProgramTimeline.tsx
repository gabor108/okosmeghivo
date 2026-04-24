import { useEffect, useRef, useState } from "react";
import { Church, Landmark, Home, MapPin } from "lucide-react";

interface ProgramItem {
  time: string;
  title: string;
  description: string;
  icon: "ceremony" | "civil" | "drinks" | "dinner" | "cake" | "dance";
  mapsLink?: string;
}

const program: ProgramItem[] = [
  {
    time: "15:30",
    title: "Szertartás",
    description: "A topolyai Sarlós Boldogasszony templomban.",
    icon: "ceremony",
    mapsLink: "https://www.google.com/maps/dir/?api=1&destination=Sarl%C3%B3s%20Boldogasszony%20templom%2C%20Topolya%2C%20Szerbia",
  },
  {
    time: "16:30",
    title: "Polgári",
    description: "A topolyai múzeumban.",
    icon: "civil",
    mapsLink: "https://www.google.com/maps/dir/?api=1&destination=Topolyai%20M%C3%BAzeum%2C%20Topolya%2C%20Szerbia",
  },
  {
    time: "18:00",
    title: "Vendégvárás",
    description: "A Kátai tanyán, gyülekező.",
    icon: "drinks",
    mapsLink: "https://www.google.com/maps/dir/?api=1&destination=K%C3%A1tai%20Tanya%2C%20Mali%20I%C4%91o%C5%A1%2C%20Szerbia",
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
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || window.innerWidth < 1024) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const sectionHeight = rect.height;
      const viewHeight = window.innerHeight;
      
      const triggerPoint = viewHeight * 0.4;
      const progress = (triggerPoint - rect.top) / sectionHeight;
      
      if (progress < 0) {
        setActiveIndex(0);
      } else if (progress > 1) {
        setActiveIndex(program.length - 1);
      } else {
        const newIndex = Math.floor(progress * program.length);
        setActiveIndex(Math.min(newIndex, program.length - 1));
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.innerWidth >= 1024) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            if (!isNaN(index)) {
              setActiveIndex(index);
            }
          }
        });
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      }
    );

    const elements = document.querySelectorAll(".timeline-track-item");
    elements.forEach((el) => observer.observe(el));

    window.addEventListener("scroll", handleScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-28 lg:py-40 overflow-hidden"
      style={{
        background:
          "linear-gradient(165deg, oklch(0.32 0.06 155), oklch(0.22 0.05 158) 60%, oklch(0.18 0.045 158))",
      }}
    >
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

        {/* MOBILE / TABLET */}
        <ol className="mt-14 sm:mt-16 relative space-y-12 sm:space-y-14 lg:hidden">
          <span
            className="absolute left-7 top-3 bottom-3 w-px bg-sage/25 z-0"
            aria-hidden="true"
          />

          {program.map((item, i) => {
            const active = i === activeIndex;
            return (
              <li
                key={i}
                data-index={i}
                className="relative pl-20 timeline-track-item"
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
                  {item.mapsLink && (
                    <a
                      href={item.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gold/10 hover:bg-gold/20 px-4 py-2 text-xs font-medium text-gold border border-gold/20 transition-all active:scale-95"
                    >
                      <ActionButtonIcon icon={item.icon} />
                      Útvonalterv
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        {/* DESKTOP */}
        <ol className="hidden lg:grid mt-20 relative grid-cols-6 gap-6">
          <span
            className="absolute left-8 right-8 top-7 h-px bg-sage/25 z-0"
            aria-hidden="true"
          />

          {program.map((item, i) => {
            const active = i === activeIndex;
            return (
              <li
                key={i}
                data-index={i}
                className="relative flex flex-col items-center text-center px-2 timeline-track-item"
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
                  {item.mapsLink && (
                    <a
                      href={item.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gold/10 hover:bg-gold/20 px-4 py-2 text-xs font-medium text-gold border border-gold/20 transition-all active:scale-95"
                    >
                      <ActionButtonIcon icon={item.icon} />
                      Útvonalterv
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function ActionButtonIcon({ icon }: { icon: ProgramItem["icon"] }) {
  const props = { size: 12, strokeWidth: 2.5 };
  switch (icon) {
    case "ceremony":
      return <Church {...props} />;
    case "civil":
      return <Landmark {...props} />;
    case "drinks":
      return <Home {...props} />;
    default:
      return <MapPin {...props} />;
  }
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

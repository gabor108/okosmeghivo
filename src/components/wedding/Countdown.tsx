import { useEffect, useState } from "react";
import { BotanicalDivider } from "./BotanicalDivider";

const TARGET = new Date("2026-09-12T16:00:00+02:00").getTime();

function getRemaining() {
  const diff = Math.max(0, TARGET - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export function Countdown() {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    setTime(getRemaining());
    const id = setInterval(() => setTime(getRemaining()), 1000);
    return () => clearInterval(id);
  }, []);

  const items = [
    { label: "nap", value: time.days },
    { label: "óra", value: time.hours },
    { label: "perc", value: time.minutes },
    { label: "mp", value: time.seconds },
  ];

  return (
    <section className="px-5 sm:px-6 py-20 lg:py-24 bg-cream-deep">
      <div className="max-w-3xl lg:max-w-4xl mx-auto text-center">
        <p className="eyebrow text-sage">Visszaszámlálás</p>
        <h2 className="mt-3 font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-forest-deep italic">
          Már csak ennyi van a nagy napig
        </h2>
        <BotanicalDivider className="max-w-[140px] mx-auto mt-4" />

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {items.map((it, idx) => (
            <div
              key={it.label}
              className="group relative rounded-3xl bg-card border border-sage-soft/60 py-6 sm:py-8 lg:py-10 px-2 shadow-sm animate-float overflow-hidden hover:shadow-md transition-all duration-500"
              style={{ animationDelay: `${idx * 0.4}s` }}
            >
              {/* Subtle background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-sage/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="relative font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-forest-deep tabular-nums leading-none tracking-tighter">
                {it.value.toString().padStart(2, "0")}
              </div>
              <div className="relative mt-3 text-[0.65rem] sm:text-xs md:text-sm uppercase tracking-[0.25em] text-sage font-medium opacity-80">
                {it.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

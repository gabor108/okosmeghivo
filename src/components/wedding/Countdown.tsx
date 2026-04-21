import { useEffect, useState } from "react";
import { BotanicalDivider } from "./BotanicalDivider";

const TARGET = new Date("2026-09-12T15:30:00+02:00").getTime();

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

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {items.map((it) => (
            <div
              key={it.label}
              className="rounded-2xl bg-card border border-sage-soft py-5 sm:py-6 lg:py-8 px-2 shadow-sm"
            >
              <div className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-forest-deep tabular-nums">
                {it.value.toString().padStart(2, "0")}
              </div>
              <div className="mt-2 text-[0.65rem] sm:text-xs md:text-sm uppercase tracking-widest text-sage">
                {it.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

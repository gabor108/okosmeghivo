import { Phone } from "lucide-react";
import { BotanicalDivider } from "./BotanicalDivider";

const CONTACTS = [
  { name: "Réka", phone: "062-83-80-425", tel: "+38162838 0425" },
  { name: "Tibi", phone: "069-50-60-537", tel: "+38169506 0537" },
];

export function ContactSection() {
  return (
    <section className="px-5 sm:px-6 pt-20 pb-10 lg:py-24 lg:pb-12">
      <div className="max-w-3xl mx-auto text-center">
        <p className="eyebrow text-sage">Elérhetőségeink</p>
        <BotanicalDivider className="max-w-[140px] mx-auto mt-5" />
        <p className="mt-6 text-foreground/80 italic font-serif text-lg">
          Ha bármi kérdésetek van, szeretettel várjuk a hívásotokat.
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {CONTACTS.map((c) => (
            <a
              key={c.name}
              href={`tel:${c.tel.replace(/\s+/g, "")}`}
              className="group rounded-2xl bg-card border border-sage-soft p-6 shadow-sm hover:shadow-md hover:border-gold transition-all flex items-center gap-4 text-left"
            >
              <div className="size-12 rounded-full bg-forest-deep flex items-center justify-center text-gold shrink-0">
                <Phone className="size-5" />
              </div>
              <div>
                <div className="font-serif text-2xl text-forest-deep">
                  {c.name}
                </div>
                <div className="font-sans text-base text-sage tracking-wide group-hover:text-forest transition-colors">
                  {c.phone}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

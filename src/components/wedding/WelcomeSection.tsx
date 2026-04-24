import { BotanicalDivider } from "./BotanicalDivider";

export function WelcomeSection({ guestName }: { guestName?: string }) {
  return (
    <section id="welcome-section" className="px-5 sm:px-6 py-20 sm:py-24 lg:py-28 text-center">
      <div className="max-w-2xl lg:max-w-3xl mx-auto">
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground">
          {guestName ? `Kedves ${guestName}!` : "Kedves Vendégünk!"}
        </h2>

        <div className="mt-8 max-w-[160px] mx-auto">
          <BotanicalDivider />
        </div>

        <p className="mt-10 text-foreground/80 leading-relaxed text-lg">
          Boldogok lennénk, ha jelen lennétek, amikor kimondjuk azt a bizonyos{" "}
          <span className="font-medium text-forest">IGEN</span>-t, ezért
          szeretettel várunk az esküvőnkön, amit vacsorával és hajnalig tartó
          ünnepléssel teszünk felejthetetlenné.
        </p>

        <p className="mt-8 font-serif italic text-2xl text-forest">
          Mi már nagyon várjuk!
        </p>
      </div>
    </section>
  );
}

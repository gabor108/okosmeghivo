import { BotanicalDivider } from "./BotanicalDivider";

export function Footer({
  brideName,
  groomName,
}: {
  brideName: string;
  groomName: string;
}) {
  return (
    <footer className="px-6 pb-16 pt-0 text-center bg-cream-deep/30">
      <div className="max-w-2xl mx-auto">
        <div className="mb-4 max-w-[120px] mx-auto opacity-60">
          <BotanicalDivider />
        </div>
        <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-forest-deep italic">
          {brideName} <span className="not-italic text-sage font-sans text-2xl sm:text-3xl mx-2">&amp;</span> {groomName}
        </p>
        <p className="mt-6 eyebrow text-forest/70">
          2026. Szeptember 12.
        </p>
      </div>
    </footer>
  );
}

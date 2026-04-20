import { BotanicalDivider } from "./BotanicalDivider";

export function Footer({
  brideName,
  groomName,
}: {
  brideName: string;
  groomName: string;
}) {
  return (
    <footer className="px-6 py-16 text-center">
      <BotanicalDivider className="max-w-[160px] mx-auto" />
      <p className="mt-8 font-serif italic text-foreground/70 max-w-md mx-auto">
        „A szeretet türelmes, jóságos; a szeretet nem irigykedik, a szeretet nem
        kérkedik, nem fuvalkodik fel."
      </p>
      <p className="mt-3 eyebrow text-sage">1 Korinthus 13:4</p>
      <p className="mt-10 font-serif text-2xl text-forest">
        {brideName} <span className="italic text-sage">&amp;</span> {groomName}
      </p>
    </footer>
  );
}

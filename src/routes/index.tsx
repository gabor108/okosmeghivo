import { createFileRoute } from "@tanstack/react-router";
import { WeddingHero } from "@/components/wedding/WeddingHero";
import { WelcomeSection } from "@/components/wedding/WelcomeSection";
import { ProgramTimeline } from "@/components/wedding/ProgramTimeline";
import { VenuesSection } from "@/components/wedding/VenuesSection";
import { RsvpForm } from "@/components/wedding/RsvpForm";
import { Countdown } from "@/components/wedding/Countdown";
import { ContactSection } from "@/components/wedding/ContactSection";
import { Footer } from "@/components/wedding/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

const WEDDING = {
  brideName: "Réka",
  groomName: "Tibi",
  date: "2026. SZEPTEMBER 12.",
  location: "Topolya · Mali Iđoš",
};

function Index() {
  // Personal guest name from URL slug (e.g. /?v=Kovacs%20csalad)
  const guestName =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("v") ?? undefined
      : undefined;

  return (
    <main className="relative">
      <WeddingHero
        guestName={guestName}
        brideName={WEDDING.brideName}
        groomName={WEDDING.groomName}
        date={WEDDING.date}
        location={WEDDING.location}
      />
      <WelcomeSection guestName={guestName} />
      <ProgramTimeline />
      <VenuesSection />
      <RsvpForm guestName={guestName} />
      <Countdown />
      <ContactSection />
      <Footer brideName={WEDDING.brideName} groomName={WEDDING.groomName} />
    </main>
  );
}

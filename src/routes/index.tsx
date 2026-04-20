import { createFileRoute } from "@tanstack/react-router";
import { WeddingHero } from "@/components/wedding/WeddingHero";
import { EventDetails } from "@/components/wedding/EventDetails";
import { RsvpForm } from "@/components/wedding/RsvpForm";
import { Footer } from "@/components/wedding/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

const WEDDING = {
  brideName: "Réka",
  groomName: "Tibi",
  date: "2025. SZEPTEMBER 13.",
  location: "Balatonfüred · Kúria Étterem",
};

function Index() {
  // Personal guest name will later come from URL slug (e.g. /?v=kovacs-csalad)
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
      <EventDetails />
      <RsvpForm guestName={guestName} />
      <Footer brideName={WEDDING.brideName} groomName={WEDDING.groomName} />
    </main>
  );
}

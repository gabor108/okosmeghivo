import { createFileRoute, redirect } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { EnvelopeIntro } from "@/components/wedding/EnvelopeIntro";
import { WeddingHero } from "@/components/wedding/WeddingHero";
import { WelcomeSection } from "@/components/wedding/WelcomeSection";
import { ProgramTimeline } from "@/components/wedding/ProgramTimeline";
import { RsvpForm } from "@/components/wedding/RsvpForm";
import { Countdown } from "@/components/wedding/Countdown";
import { ContactSection } from "@/components/wedding/ContactSection";
import { Footer } from "@/components/wedding/Footer";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { v?: string } => {
    return {
      v: (search.v as string) || undefined,
    };
  },
  beforeLoad: ({ search }) => {
    const guestName = search.v;
    if (typeof window !== "undefined") {
      const isAdmin = localStorage.getItem("isAdmin") === "true";
      if (!guestName && !isAdmin) {
        throw redirect({
          to: "/login",
        });
      }
    }
  },
  head: () => ({
    meta: [
      { title: "Réka & Tibi" },
      { property: "og:title", content: "Réka & Tibi" },
      { property: "og:description", content: "Szeretettel meghívunk az esküvőnkre!" },
      { property: "og:image", content: "/wedding_invite_envelope_og.png" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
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

  // Envelope intro state — only show for guests (not admins)
  const isAdmin = typeof window !== "undefined" && localStorage.getItem("isAdmin") === "true";
  const [showEnvelope, setShowEnvelope] = useState(!!guestName && !isAdmin);

  useEffect(() => {
    // Auth check fallback (beforeLoad handles the main redirect)
    if (typeof window !== "undefined") {
      const isAdmin = localStorage.getItem("isAdmin") === "true";
      if (!guestName && !isAdmin) {
        window.location.replace("/login");
        return;
      }
    }

    // Force scroll to top on reload
    if (typeof window !== "undefined") {
      window.history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
    }

    if (guestName && typeof window !== "undefined") {
      try {
        const STORAGE_KEY = "wedding_guests";
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        let changed = false;

        const updated = stored.map((g: any) => {
          if (g.name.toLowerCase() === guestName.toLowerCase()) {
            changed = true;
            return {
              ...g,
              hasOpened: true,
              openTime: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            };
          }
          return g;
        });

        if (changed) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
          // Sync visit to cloud
          try {
            fetch("/api/guests.php", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(updated),
            });
          } catch (e) {
            console.error("Cloud visit sync failed:", e);
          }
        }
      } catch (e) {
        console.error("Failed to log visit:", e);
      }
    }
  }, [guestName]);

  // Prevent flash of content if redirecting
  if (typeof window !== "undefined") {
    const isAdmin = localStorage.getItem("isAdmin") === "true";
    if (!guestName && !isAdmin) return null;
  }

  return (
    <main className="relative">
      {/* Envelope intro overlay for guests */}
      {showEnvelope && (
        <EnvelopeIntro
          onComplete={() => setShowEnvelope(false)}
          brideName={WEDDING.brideName}
          groomName={WEDDING.groomName}
        />
      )}
      <WeddingHero
        guestName={guestName}
        brideName={WEDDING.brideName}
        groomName={WEDDING.groomName}
        date={WEDDING.date}
        location={WEDDING.location}
      />
      <WelcomeSection guestName={guestName} />
      <ProgramTimeline />
      <RsvpForm guestName={guestName} />
      <Countdown />
      <ContactSection />
      <Footer brideName={WEDDING.brideName} groomName={WEDDING.groomName} />
    </main>
  );
}

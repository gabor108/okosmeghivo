import { useState } from "react";
import { z } from "zod";
import { BotanicalDivider } from "./BotanicalDivider";

const rsvpSchema = z.object({
  guestName: z.string().trim().min(1, "Kérjük add meg a neved.").max(120),
  attending: z.enum(["yes", "no"]),
  totalGuests: z.number().int().min(1).max(10),
  children: z.number().int().min(0).max(10),
  needsLodging: z.boolean(),
  message: z.string().trim().max(500).optional(),
});

type Attending = "yes" | "no" | null;

const STORAGE_KEY = "wedding-rsvp-draft";

export function RsvpForm({ guestName: initialGuest }: { guestName?: string }) {
  const [guestName, setGuestName] = useState(initialGuest ?? "");
  const [attending, setAttending] = useState<Attending>(null);
  const [totalGuests, setTotalGuests] = useState(1);
  const [children, setChildren] = useState(0);
  const [needsLodging, setNeedsLodging] = useState(false);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!attending) {
      setError("Kérjük jelöld, hogy jössz-e.");
      return;
    }

    const result = rsvpSchema.safeParse({
      guestName,
      attending,
      totalGuests: attending === "yes" ? totalGuests : 0,
      children: attending === "yes" ? children : 0,
      needsLodging: attending === "yes" ? needsLodging : false,
      message: message.trim() || undefined,
    });

    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Érvénytelen adat.");
      return;
    }

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...result.data, savedAt: Date.now() }),
      );
    } catch {
      /* localStorage may be disabled */
    }
    setSubmitted(true);
  };

  if (submitted) {
    const isYes = attending === "yes";
    return (
      <section className="px-6 py-24">
        <div className="max-w-xl mx-auto text-center">
          <div
            className="rounded-3xl bg-card p-12 animate-in fade-in zoom-in-95 duration-700"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <div
              className={`mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full ${
                isYes ? "bg-sage-soft" : "bg-muted"
              }`}
            >
              {isYes ? (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-forest">
                  <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-forest">
                  <path d="M12 21s-7-4.5-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.5-7 11-7 11z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
            <p className="eyebrow">
              {isYes ? "Köszönjük a visszajelzést" : "Köszönjük, hogy jeleztétek"}
            </p>
            <h2 className="font-serif text-4xl mt-3 text-foreground italic">
              {isYes ? "Alig várjuk, hogy találkozzunk!" : "Nagyon fogtok hiányozni"}
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              {isYes
                ? "Köszönjük, hogy velünk ünnepeltek ezen a különleges napon. A részleteket időben elküldjük — addig is, ha bármi kérdésetek van, keressetek minket bátran!"
                : "Nagyon sajnáljuk, hogy nem tudtok eljönni — köszönjük, hogy szántatok időt a visszajelzésre. Gondolatban veletek leszünk a nagy napon, és reméljük, hamarosan találkozunk!"}
            </p>
            <div className="mt-8 max-w-[160px] mx-auto">
              <BotanicalDivider />
            </div>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-6 text-sm text-sage hover:text-forest underline underline-offset-4 transition-colors"
            >
              Módosítom a választ
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="rsvp" className="px-5 sm:px-6 py-20 sm:py-24">
      <div className="max-w-xl lg:max-w-2xl mx-auto">
        <div className="text-center">
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-foreground italic">
            Visszajelzés
          </h2>
          <div className="mt-8 max-w-[160px] mx-auto">
            <BotanicalDivider />
          </div>
        </div>

        <p className="mt-10 text-foreground/80 leading-relaxed text-center">
          Jogosítványotok megóvása érdekében a tanyán szobák is foglalhatók.
          Ezek önköltségesek, a foglalásban viszont szívesen segítünk. Kérjük,
          hogy szállásigényeteket és részvételeteket{" "}
          <span className="font-medium text-forest">
            augusztus 1-ig jelezzétek nekünk!
          </span>
        </p>

        {/* Lodging info card */}
        <div className="mt-10 mx-auto max-w-xs">
          <div
            className="rounded-2xl bg-sage-soft/40 border border-sage/30 p-6 text-center"
            style={{ boxShadow: "var(--shadow-soft)" }}
          >
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-card text-gold">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 18v-6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6M3 18h18M3 18v2M21 18v2M7 9V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3" />
              </svg>
            </div>
            <p className="mt-3 font-serif text-lg text-foreground">
              Szállás a tanyán
            </p>
            <p className="mt-2">
              <span className="font-serif text-2xl text-gold">15 €</span>
              <span className="text-sm text-muted-foreground"> / fő</span>
            </p>
          </div>
        </div>

        <p className="mt-10 text-center text-foreground/80 italic">
          Arra kérünk, akkor is jelezz vissza, ha bármilyen okból nem tudsz
          eljönni.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 rounded-3xl bg-card p-7 sm:p-10 space-y-7"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          {/* Guest name */}
          <div>
            <label className="eyebrow mb-3 block" htmlFor="guest-name">
              Neved / Család neve
            </label>
            <input
              id="guest-name"
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value.slice(0, 120))}
              placeholder="Minta János és családja"
              className="w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition"
              required
            />
          </div>

          {/* Attending toggle */}
          <fieldset>
            <legend className="eyebrow mb-3 block">Részvétel</legend>
            <div className="grid grid-cols-2 gap-3">
              <ChoiceCard
                selected={attending === "yes"}
                onClick={() => setAttending("yes")}
                label="Örömmel jövünk"
                tone="primary"
              />
              <ChoiceCard
                selected={attending === "no"}
                onClick={() => setAttending("no")}
                label="Sajnos nem"
                tone="muted"
              />
            </div>
          </fieldset>

          {/* Guest count — only when attending */}
          {attending === "yes" && (
            <div className="space-y-5 animate-in fade-in slide-in-from-top-2 duration-500">
              <div>
                <label className="eyebrow mb-3 block" htmlFor="total-guests">
                  Hány fő részvételére számítsunk?
                </label>
                <SelectDropdown
                  id="total-guests"
                  value={totalGuests}
                  onChange={(v) => {
                    setTotalGuests(v);
                    if (children > v) setChildren(v);
                  }}
                  options={Array.from({ length: 10 }, (_, i) => ({
                    value: i + 1,
                    label: `${i + 1} fő`,
                  }))}
                />
              </div>

              <div>
                <label className="eyebrow mb-3 block" htmlFor="children-count">
                  Ebből gyermek 0–2 év
                </label>
                <SelectDropdown
                  id="children-count"
                  value={children}
                  onChange={setChildren}
                  options={Array.from(
                    { length: Math.max(totalGuests + 1, 5) },
                    (_, i) => ({ value: i, label: String(i) }),
                  )}
                />
              </div>

              {/* Lodging checkbox */}
              <button
                type="button"
                onClick={() => setNeedsLodging(!needsLodging)}
                className={`w-full flex items-center gap-4 rounded-xl border p-4 text-left transition ${
                  needsLodging
                    ? "border-forest bg-sage-soft/60"
                    : "border-border bg-background/60 hover:border-sage"
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${
                    needsLodging
                      ? "border-forest bg-forest text-cream"
                      : "border-border bg-background"
                  }`}
                >
                  {needsLodging && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                <span>
                  <span className="block font-medium text-foreground">
                    Szállást szeretnénk a tanyán
                  </span>
                  <span className="block text-xs text-muted-foreground mt-0.5">
                    15 € / fő — segítünk a foglalásban
                  </span>
                </span>
              </button>
            </div>
          )}

          {/* Message */}
          <div>
            <label className="eyebrow mb-3 block" htmlFor="rsvp-message">
              {attending === "no" ? "Megjegyzés" : "Üzenet az ifjú párnak"}
            </label>
            <textarea
              id="rsvp-message"
              value={message}
              onChange={(e) => setMessage(e.target.value.slice(0, 500))}
              placeholder={
                attending === "no"
                  ? "Nagyon sajnáljuk, hogy nem tudunk ott lenni… pár kedves szó nektek"
                  : "Pár kedves szó az ifjú párnak…"
              }
              rows={4}
              className="w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition resize-none"
            />
            <p className="mt-1.5 text-right text-xs text-muted-foreground">
              {message.length}/500
            </p>
          </div>

          {error && (
            <p className="text-sm text-destructive text-center">{error}</p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl py-4 font-medium text-primary-foreground transition-all hover:brightness-110 active:scale-[0.99]"
            style={{
              background: "var(--gradient-forest)",
              boxShadow: "var(--shadow-soft)",
            }}
          >
            Visszajelzés elküldése
          </button>
        </form>
      </div>
    </section>
  );
}

function ChoiceCard({
  selected,
  onClick,
  label,
  tone,
}: {
  selected: boolean;
  onClick: () => void;
  label: string;
  tone: "primary" | "muted";
}) {
  const isPrimary = tone === "primary";
  const base =
    "group relative overflow-hidden rounded-2xl border p-5 text-center transition-all duration-300";

  const selectedStyle = isPrimary
    ? "border-forest text-cream shadow-[var(--shadow-soft)]"
    : "border-sage bg-cream-deep text-forest-deep";
  const idle =
    "border-border bg-background/60 text-foreground hover:border-sage hover:bg-sage-soft/40";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${base} ${selected ? selectedStyle : idle}`}
      aria-pressed={selected}
      style={
        selected && isPrimary
          ? { background: "var(--gradient-forest)" }
          : undefined
      }
    >
      {/* Decorative icon */}
      <div
        className={`mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
          selected
            ? isPrimary
              ? "bg-cream/15 text-gold"
              : "bg-forest/10 text-forest"
            : "bg-sage-soft/50 text-sage"
        }`}
      >
        {isPrimary ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12c2-3 5-5 9-5s7 2 9 5c-2 3-5 5-9 5s-7-2-9-5z" />
            <path d="M12 9v6M9 12h6" transform="rotate(45 12 12)" />
          </svg>
        )}
      </div>
      <p className="font-serif text-xl leading-tight">{label}</p>
      <p
        className={`mt-1 text-[0.7rem] tracking-wide uppercase ${
          selected ? (isPrimary ? "text-cream/70" : "text-sage") : "text-muted-foreground"
        }`}
      >
        {isPrimary ? "Ott leszünk" : "Nem tudunk jönni"}
      </p>
    </button>
  );
}

function SelectDropdown({
  id,
  value,
  onChange,
  options,
}: {
  id: string;
  value: number;
  onChange: (v: number) => void;
  options: { value: number; label: string }[];
}) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full appearance-none rounded-xl border border-border bg-background/60 px-4 py-3 pr-10 text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sage"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 9l6 6 6-6" />
      </svg>
    </div>
  );
}

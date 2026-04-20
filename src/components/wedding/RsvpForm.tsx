import { useState } from "react";
import { z } from "zod";
import { BotanicalDivider } from "./BotanicalDivider";

const rsvpSchema = z.object({
  attending: z.enum(["yes", "no"]),
  adults: z.number().int().min(0).max(10),
  children: z.number().int().min(0).max(10),
  message: z.string().trim().max(500).optional(),
});

type Attending = "yes" | "no" | null;

const STORAGE_KEY = "wedding-rsvp-draft";

export function RsvpForm({ guestName }: { guestName?: string }) {
  const [attending, setAttending] = useState<Attending>(null);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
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
      attending,
      adults: attending === "yes" ? adults : 0,
      children: attending === "yes" ? children : 0,
      message: message.trim() || undefined,
    });

    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Érvénytelen adat.");
      return;
    }

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...result.data, guestName, savedAt: Date.now() }),
      );
    } catch {
      /* localStorage may be disabled */
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="px-6 py-20">
        <div className="max-w-xl mx-auto text-center">
          <div className="rounded-3xl bg-card p-12" style={{ boxShadow: "var(--shadow-card)" }}>
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-sage-soft">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-forest">
                <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="eyebrow">Köszönjük</p>
            <h2 className="font-serif text-4xl mt-3 text-foreground">
              {attending === "yes" ? "Alig várjuk!" : "Köszönjük a visszajelzést"}
            </h2>
            <p className="mt-4 text-muted-foreground">
              {attending === "yes"
                ? "Visszajelzésedet rögzítettük. Találkozunk a nagy napon!"
                : "Sajnáljuk, hogy nem tudsz eljönni — gondolatban veled leszünk."}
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
    <section id="rsvp" className="px-6 py-20 sm:py-24">
      <div className="max-w-xl mx-auto">
        <div className="text-center">
          <p className="eyebrow">Visszajelzés</p>
          <h2 className="font-serif text-4xl sm:text-5xl mt-3 text-foreground">
            Eljössz?
          </h2>
          <p className="mt-4 text-muted-foreground">
            Kérjük, jelezd vissza{guestName ? `, ${guestName}` : ""},
            hogy ott leszel-e velünk.
          </p>
          <div className="mt-8 max-w-[200px] mx-auto">
            <BotanicalDivider />
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-12 rounded-3xl bg-card p-7 sm:p-10 space-y-7"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          {/* Attending toggle */}
          <fieldset>
            <legend className="eyebrow mb-3 block">Részvétel</legend>
            <div className="grid grid-cols-2 gap-3">
              <ChoiceCard
                selected={attending === "yes"}
                onClick={() => setAttending("yes")}
                label="Örömmel jövök"
                sub="Ott leszek"
                tone="primary"
              />
              <ChoiceCard
                selected={attending === "no"}
                onClick={() => setAttending("no")}
                label="Sajnos nem"
                sub="Nem tudok jönni"
                tone="muted"
              />
            </div>
          </fieldset>

          {/* Guest count — only when attending */}
          {attending === "yes" && (
            <div className="space-y-5 animate-in fade-in slide-in-from-top-2 duration-500">
              <Counter
                label="Felnőtt"
                hint="14 év felett"
                value={adults}
                onChange={setAdults}
                min={1}
              />
              <Counter
                label="Gyerek"
                hint="0–14 év között"
                value={children}
                onChange={setChildren}
                min={0}
              />
            </div>
          )}

          {/* Message */}
          <div>
            <label className="eyebrow mb-3 block" htmlFor="rsvp-message">
              Üzenet az ifjú párnak
            </label>
            <textarea
              id="rsvp-message"
              value={message}
              onChange={(e) => setMessage(e.target.value.slice(0, 500))}
              placeholder="Pár kedves szó, étel-allergia, vagy bármi amit tudnunk kell…"
              rows={4}
              className="w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition resize-none font-sans"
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
  sub,
  tone,
}: {
  selected: boolean;
  onClick: () => void;
  label: string;
  sub: string;
  tone: "primary" | "muted";
}) {
  const base =
    "group relative rounded-2xl border p-5 text-left transition-all duration-300";
  const selectedStyle =
    tone === "primary"
      ? "border-forest bg-forest text-primary-foreground shadow-[var(--shadow-soft)]"
      : "border-forest/60 bg-sage-soft text-forest";
  const idle =
    "border-border bg-background/60 text-foreground hover:border-sage hover:bg-sage-soft/40";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${base} ${selected ? selectedStyle : idle}`}
      aria-pressed={selected}
    >
      <span
        className={`absolute right-4 top-4 flex h-5 w-5 items-center justify-center rounded-full border ${
          selected
            ? tone === "primary"
              ? "border-primary-foreground/60 bg-primary-foreground/10"
              : "border-forest bg-forest"
            : "border-border"
        }`}
      >
        {selected && (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className={tone === "primary" ? "text-primary-foreground" : "text-cream"}>
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <p className="font-serif text-xl">{label}</p>
      <p className={`mt-1 text-xs ${selected && tone === "primary" ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
        {sub}
      </p>
    </button>
  );
}

function Counter({
  label,
  hint,
  value,
  onChange,
  min,
}: {
  label: string;
  hint: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="font-serif text-lg text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </div>
      <div className="flex items-center gap-1 rounded-full border border-border bg-background/60 p-1">
        <CounterButton
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          label="−"
          ariaLabel="Csökkentés"
        />
        <span className="w-10 text-center font-serif text-lg text-foreground tabular-nums">
          {value}
        </span>
        <CounterButton
          onClick={() => onChange(Math.min(10, value + 1))}
          disabled={value >= 10}
          label="+"
          ariaLabel="Növelés"
        />
      </div>
    </div>
  );
}

function CounterButton({
  onClick,
  disabled,
  label,
  ariaLabel,
}: {
  onClick: () => void;
  disabled: boolean;
  label: string;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className="flex h-9 w-9 items-center justify-center rounded-full text-forest transition hover:bg-sage-soft disabled:opacity-30 disabled:hover:bg-transparent"
    >
      {label}
    </button>
  );
}

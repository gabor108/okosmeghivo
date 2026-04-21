import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Lock } from "lucide-react";
import { BotanicalDivider } from "@/components/wedding/BotanicalDivider";

const ADMIN_PASSWORD = "rekatibi2026";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Bejelentkezés — Réka & Tibi" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined" && localStorage.getItem("isAdmin") === "true") {
      navigate({ to: "/admin" });
    }
  }, [navigate]);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (password === ADMIN_PASSWORD) {
      localStorage.setItem("isAdmin", "true");
      navigate({ to: "/admin" });
    } else {
      setError("Hibás jelszó!");
    }
  };

  return (
    <main
      className="min-h-[100dvh] flex items-center justify-center px-5 sm:px-6 py-16 relative overflow-hidden"
      style={{ background: "var(--gradient-page)" }}
    >
      {/* Soft botanical background glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, oklch(0.92 0.025 150 / 0.9), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -right-24 h-[26rem] w-[26rem] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, oklch(0.86 0.06 90 / 0.7), transparent 70%)",
        }}
      />

      <div
        className="relative w-full max-w-md rounded-3xl bg-card border border-sage-soft/60 p-8 sm:p-10 animate-in fade-in slide-in-from-bottom-6 duration-700"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        <div className="text-center">
          <div
            className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full text-cream"
            style={{ background: "var(--gradient-forest)" }}
          >
            <Lock className="h-6 w-6" strokeWidth={1.5} />
          </div>
          <p className="eyebrow">Adminisztráció</p>
          <h1 className="font-serif italic text-3xl sm:text-4xl mt-2 text-forest-deep">
            Réka &amp; Tibi
          </h1>
          <BotanicalDivider className="max-w-[120px] mx-auto mt-4" />
          <p className="mt-4 text-sm text-muted-foreground">
            Jelentkezz be a vendéglista kezeléséhez.
          </p>
        </div>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          {error && (
            <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive text-center animate-in slide-in-from-top-2 fade-in">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="admin-password"
              className="eyebrow mb-2 block"
            >
              Jelszó
            </label>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-sage"
                strokeWidth={1.6}
              />
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                placeholder="••••••••"
                className="w-full rounded-xl border border-border bg-background/60 pl-11 pr-4 py-3 text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl py-3.5 font-medium text-primary-foreground transition-all hover:brightness-110 active:scale-[0.99]"
            style={{
              background: "var(--gradient-forest)",
              boxShadow: "var(--shadow-soft)",
            }}
          >
            Belépés
          </button>
        </form>
      </div>
    </main>
  );
}

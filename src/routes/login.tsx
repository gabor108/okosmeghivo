import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, useRef } from "react";
import { Lock } from "lucide-react";
import { BotanicalDivider } from "@/components/wedding/BotanicalDivider";

const ACCESS_CODE = "RekaTibi20260912@";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Admin" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [val, setVal] = useState("");
  const [error, setError] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const inputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem("isAdmin") === "true") {
      navigate({ to: "/admin" });
      return;
    }
    setAuthChecked(true);
  }, [navigate]);

  const handleLogin = () => {
    if (val === ACCESS_CODE) {
      localStorage.setItem("isAdmin", "true");
      window.location.href = "/admin";
    } else {
      setError("Hibás belépési kód!");
      setVal("");
      if (inputRef.current) inputRef.current.innerText = "";
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleLogin();
    }
  };

  // Don't flash login form while we redirect logged-in admins
  if (!authChecked) return null;

  return (
    <main
      className="min-h-[100dvh] flex items-center justify-center px-5 sm:px-6 py-16 relative overflow-hidden"
      style={{ background: "var(--gradient-page)" }}
    >
      {/* Background glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full opacity-60 blur-3xl"
        style={{
          background: "radial-gradient(circle, oklch(0.92 0.025 150 / 0.9), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -right-24 h-[26rem] w-[26rem] rounded-full opacity-50 blur-3xl"
        style={{
          background: "radial-gradient(circle, oklch(0.86 0.06 90 / 0.7), transparent 70%)",
        }}
      />

      <div
        className="relative w-full max-w-md rounded-3xl bg-card border border-sage-soft/60 p-8 sm:p-10 text-center animate-in fade-in zoom-in-95 duration-700"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        <div
          className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full text-cream shadow-inner"
          style={{ background: "var(--gradient-forest)" }}
        >
          <Lock className="h-6 w-6" strokeWidth={1.5} />
        </div>

        <p className="eyebrow text-[0.65rem] uppercase tracking-[0.2em] text-sage mb-2">Adminisztráció</p>
        <h1 className="font-serif italic text-3xl sm:text-4xl text-forest-deep">
          Réka &amp; Tibi
        </h1>

        <BotanicalDivider className="max-w-[120px] mx-auto mt-4 mb-6" />

        <p className="text-sm text-muted-foreground mb-8">
          Írd be a belépési kódot az admin felülethez.
        </p>

        {error && (
          <div className="mb-6 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive animate-in slide-in-from-top-2 fade-in">
            {error}
          </div>
        )}

        <div className="space-y-6">
          {/* contentEditable div instead of input — immune to password manager freezes */}
          <div className="relative group">
            <div
              ref={inputRef}
              contentEditable
              onInput={(e) => setVal(e.currentTarget.textContent?.trim() || "")}
              onKeyDown={onKeyDown}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              className={`w-full rounded-xl border bg-background/60 px-4 py-3.5 text-foreground text-center outline-none transition-all duration-300 min-h-[52px] flex items-center justify-center
                ${isFocused ? 'border-sage ring-2 ring-sage/20 bg-white' : 'border-border'}
              `}
              style={{
                WebkitTextSecurity: "disc",
                // @ts-ignore
                textSecurity: "disc",
                whiteSpace: 'nowrap',
                overflow: 'hidden'
              } as any}
            />
            {!isFocused && !val && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-muted-foreground/40 text-sm tracking-widest">
                BELÉPÉSI KÓD
              </div>
            )}
          </div>

          <button
            onClick={handleLogin}
            className="w-full rounded-xl py-4 font-semibold text-primary-foreground tracking-wide transition-all hover:brightness-110 active:scale-[0.98] shadow-md hover:shadow-lg"
            style={{ background: "var(--gradient-forest)" }}
          >
            Belépés
          </button>
        </div>

        <p className="mt-8 text-[0.6rem] text-sage/40 uppercase tracking-[0.3em]">
          Minden jog fenntartva • 2026
        </p>
      </div>
    </main>
  );
}

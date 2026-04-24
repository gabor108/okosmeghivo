import { useState, useCallback, useEffect } from "react";

interface EnvelopeIntroProps {
  onComplete: () => void;
  brideName: string;
  groomName: string;
}

/**
 * Elegant tap-to-open envelope intro.
 * Cream paper, gold trim, botanical sprig, wax seal that cracks
 * before the flap unfolds. Uses 2D transforms for broad compatibility.
 */
export function EnvelopeIntro({ onComplete, brideName, groomName }: EnvelopeIntroProps) {
  // 0 = sealed, 1 = seal cracking, 2 = seal falls + flap opening, 3 = zoom in, 4 = fade out
  const [stage, setStage] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleOpen = useCallback(() => {
    if (stage !== 0) return;
    setStage(1);                              // crack seal
    setTimeout(() => setStage(2), 600);       // seal falls + flap opens
    setTimeout(() => setStage(3), 1900);      // zoom in
    setTimeout(() => {
      setStage(4);
      onComplete();
    }, 2700);
  }, [stage, onComplete]);

  if (!mounted) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at center, #faf6ec 0%, #efe7d3 60%, #e3d8bd 100%)",
        opacity: stage >= 4 ? 0 : 1,
        transition: "opacity 900ms ease-in-out",
        pointerEvents: stage >= 4 ? "none" : "auto",
      }}
    >
      {/* Soft vignette + subtle paper grain */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(60,45,20,0.18) 100%)",
        }}
      />

      {/* Envelope container */}
      <div
        onClick={handleOpen}
        className="relative cursor-pointer select-none"
        style={{
          width: "min(86vw, 460px)",
          aspectRatio: "1.5 / 1",
          transform: stage >= 3 ? "scale(2.6)" : "scale(1)",
          opacity: stage >= 3 ? 0 : 1,
          transition:
            "transform 1400ms cubic-bezier(0.4, 0, 0.2, 1), opacity 900ms ease-in-out",
          filter: "drop-shadow(0 25px 40px rgba(70,50,20,0.25))",
        }}
      >
        {/* Soft floor shadow */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: "auto 8% -10%",
            height: "16%",
            background: "rgba(60,40,15,0.25)",
            borderRadius: "50%",
            filter: "blur(22px)",
            opacity: stage >= 2 ? 0 : 0.7,
            transition: "opacity 700ms ease",
          }}
        />

        {/* ── ENVELOPE BACK ── */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(160deg, #f8f0db 0%, #efe3c4 60%, #e6d6ae 100%)",
            borderRadius: "4px",
            border: "1px solid rgba(150,120,70,0.25)",
            boxShadow: "inset 0 0 60px rgba(120,90,40,0.12)",
          }}
        />

        {/* ── INSIDE OF ENVELOPE (revealed when flap opens) ── */}
        <div
          style={{
            position: "absolute",
            inset: "1px 1px auto 1px",
            height: "55%",
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            background:
              "linear-gradient(180deg, #e6d4ac 0%, #d6c08c 100%)",
            boxShadow: "inset 0 12px 24px rgba(80,55,20,0.25)",
          }}
        />

        {/* ── FRONT POCKET ── */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 20,
            background:
              "linear-gradient(170deg, #fbf3de 0%, #f3e6c5 50%, #ead7ab 100%)",
            borderRadius: "4px",
            border: "1px solid rgba(150,120,70,0.3)",
            boxShadow:
              "0 18px 50px rgba(70,50,20,0.18), inset 0 0 40px rgba(255,250,235,0.4)",
            overflow: "hidden",
          }}
        >
          {/* Gold inner border */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: "8px",
              border: "1px solid rgba(176,141,72,0.5)",
              borderRadius: "2px",
              pointerEvents: "none",
            }}
          />
          {/* Inner second hairline */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: "12px",
              border: "0.5px solid rgba(176,141,72,0.25)",
              borderRadius: "2px",
              pointerEvents: "none",
            }}
          />

          {/* Fold lines on pocket */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 400 266"
            preserveAspectRatio="none"
          >
            <path
              d="M0,266 L200,135 L400,266"
              fill="none"
              stroke="rgba(150,120,70,0.35)"
              strokeWidth="1"
            />
            <path
              d="M0,0 L200,135 L0,266"
              fill="none"
              stroke="rgba(150,120,70,0.18)"
              strokeWidth="0.5"
            />
            <path
              d="M400,0 L200,135 L400,266"
              fill="none"
              stroke="rgba(150,120,70,0.18)"
              strokeWidth="0.5"
            />
          </svg>
        </div>

        {/* ── ENVELOPE FLAP ── */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "55%",
            zIndex: 30,
            transformOrigin: "top center",
            transform: stage >= 2 ? "scaleY(-1) translateY(2px)" : "scaleY(1)",
            transition: "transform 1200ms cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          {/* Flap front face */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              background:
                "linear-gradient(170deg, #fbf3de 0%, #f1e2bd 60%, #e6d3a4 100%)",
              border: "1px solid rgba(150,120,70,0.3)",
            }}
          >
            {/* Botanical sprig on flap */}
            <svg
              className="absolute"
              style={{ left: "50%", top: "12%", transform: "translateX(-50%)", opacity: 0.55 }}
              width="80"
              height="32"
              viewBox="0 0 80 32"
              fill="none"
              aria-hidden
            >
              <path
                d="M40 4 Q 40 16 40 26"
                stroke="#7a8a6a"
                strokeWidth="0.8"
                strokeLinecap="round"
              />
              <ellipse cx="34" cy="11" rx="5" ry="2" fill="#9aaa86" transform="rotate(-30 34 11)" opacity="0.7" />
              <ellipse cx="46" cy="11" rx="5" ry="2" fill="#9aaa86" transform="rotate(30 46 11)" opacity="0.7" />
              <ellipse cx="32" cy="18" rx="6" ry="2.2" fill="#8aa078" transform="rotate(-25 32 18)" opacity="0.6" />
              <ellipse cx="48" cy="18" rx="6" ry="2.2" fill="#8aa078" transform="rotate(25 48 18)" opacity="0.6" />
            </svg>
            {/* Fold line on flap */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 400 148"
              preserveAspectRatio="none"
            >
              <path
                d="M0,0 L200,146 L400,0"
                fill="none"
                stroke="rgba(150,120,70,0.35)"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </svg>
            {/* Light reflection */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to bottom, rgba(255,250,235,0.35), transparent 60%)",
              }}
            />
          </div>
        </div>

        {/* ── WAX SEAL ── (cracks then falls) */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "55%",
            width: "72px",
            height: "72px",
            zIndex: 45,
            transform: `translate(-50%, -50%) ${
              stage >= 2
                ? "translateY(80px) rotate(35deg) scale(0.7)"
                : stage === 1
                ? "scale(1.05)"
                : "scale(1)"
            }`,
            opacity: stage >= 2 ? 0 : 1,
            transition:
              "transform 800ms cubic-bezier(0.5, 0, 0.3, 1), opacity 600ms ease 400ms",
          }}
        >
          {/* Left half of seal */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: stage >= 1 ? "translateX(-6px) rotate(-8deg)" : "translateX(0) rotate(0)",
              transition: "transform 500ms cubic-bezier(0.5, 0, 0.3, 1)",
              clipPath: "polygon(0 0, 52% 0, 46% 100%, 0 100%)",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(circle at 30% 30%, #6b3a3f 0%, #4a2128 45%, #2d1015 100%)",
                borderRadius: "48% 52% 45% 55% / 50% 48% 52% 50%",
                boxShadow:
                  "0 6px 14px rgba(0,0,0,0.4), inset 0 -3px 8px rgba(0,0,0,0.3)",
              }}
            />
          </div>
          {/* Right half of seal */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: stage >= 1 ? "translateX(6px) rotate(8deg)" : "translateX(0) rotate(0)",
              transition: "transform 500ms cubic-bezier(0.5, 0, 0.3, 1)",
              clipPath: "polygon(48% 0, 100% 0, 100% 100%, 54% 100%)",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(circle at 30% 30%, #6b3a3f 0%, #4a2128 45%, #2d1015 100%)",
                borderRadius: "48% 52% 45% 55% / 50% 48% 52% 50%",
                boxShadow:
                  "0 6px 14px rgba(0,0,0,0.4), inset 0 -3px 8px rgba(0,0,0,0.3)",
              }}
            />
          </div>
          {/* Monogram (fades when crack starts) */}
          <span
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Playfair Display', serif",
              color: "rgba(250,235,200,0.92)",
              fontSize: "24px",
              fontStyle: "italic",
              fontWeight: 600,
              userSelect: "none",
              textShadow: "0 1px 2px rgba(0,0,0,0.4)",
              opacity: stage >= 1 ? 0 : 1,
              transition: "opacity 250ms ease",
              letterSpacing: "-1px",
            }}
          >
            {brideName[0]}
            <span style={{ fontSize: "13px", opacity: 0.6, margin: "0 2px" }}>&</span>
            {groomName[0]}
          </span>
          {/* Highlight shine */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              top: "10px",
              left: "16px",
              width: "22px",
              height: "11px",
              background: "rgba(255,220,190,0.18)",
              borderRadius: "50%",
              filter: "blur(4px)",
              transform: "rotate(-25deg)",
            }}
          />
        </div>

        {/* ── TAP HINT ── */}
        {stage === 0 && (
          <div
            style={{
              position: "absolute",
              bottom: "-66px",
              left: 0,
              right: 0,
              textAlign: "center",
            }}
          >
            <p
              style={{
                color: "#5a4523",
                fontSize: "clamp(0.78rem, 2.8vw, 0.92rem)",
                letterSpacing: "0.42em",
                fontFamily: "'Playfair Display', serif",
                fontWeight: 600,
                fontStyle: "italic",
                animation: "envelopePulse 2.2s ease-in-out infinite",
                paddingLeft: "0.42em",
              }}
            >
              — Koppints a megnyitáshoz —
            </p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes envelopePulse {
          0%, 100% { opacity: 0.55; transform: translateY(0); }
          50% { opacity: 1; transform: translateY(-2px); }
        }
      `}</style>
    </div>
  );
}

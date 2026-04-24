import { useState, useCallback } from "react";

interface EnvelopeIntroProps {
  onComplete: () => void;
  brideName: string;
  groomName: string;
}

/**
 * Tap-to-open envelope intro.
 * Uses only 2D transforms (scaleY, opacity, translate) for maximum
 * cross-browser compatibility — works on Samsung Internet, iOS Safari,
 * Chrome, Firefox, etc.
 */
export function EnvelopeIntro({ onComplete, brideName, groomName }: EnvelopeIntroProps) {
  // 0 = sealed, 1 = seal breaking, 2 = flap opening, 3 = zoom in, 4 = fade out
  const [stage, setStage] = useState(0);

  const handleOpen = useCallback(() => {
    if (stage !== 0) return;

    // 1. Break seal
    setStage(1);

    // 2. Open flap
    setTimeout(() => setStage(2), 350);

    // 3. Zoom in
    setTimeout(() => setStage(3), 1400);

    // 4. Fade out & reveal content
    setTimeout(() => {
      setStage(4);
      onComplete();
    }, 2000);
  }, [stage, onComplete]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
      style={{
        background: "radial-gradient(circle at center, #fdfbf7, #f2eee5)",
        opacity: stage >= 4 ? 0 : 1,
        transition: "opacity 800ms ease-in-out",
        pointerEvents: stage >= 4 ? "none" : "auto",
      }}
    >
      {/* Envelope container — static, no float */}
      <div
        onClick={handleOpen}
        className="relative cursor-pointer select-none"
        style={{
          width: "min(88vw, 480px)",
          aspectRatio: "1.45 / 1",
          transform: stage >= 3 ? "scale(2.5)" : "scale(1)",
          opacity: stage >= 3 ? 0.3 : 1,
          transition: "transform 1200ms cubic-bezier(0.4, 0, 0.2, 1), opacity 800ms ease-in-out",
        }}
      >
        {/* Shadow under envelope */}
        <div
          style={{
            position: "absolute",
            inset: "auto 12% -8%",
            height: "14%",
            background: "rgba(0,0,0,0.1)",
            borderRadius: "50%",
            filter: "blur(20px)",
            opacity: stage >= 2 ? 0 : 1,
            transition: "opacity 600ms ease",
          }}
        />

        {/* ── ENVELOPE BACK ── */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "#f1f5f2",
            border: "1px solid #d2dbd3",
            borderRadius: "3px",
          }}
        />

        {/* ── INSIDE TRIANGLE (visible when flap opens) ── */}
        <div
          style={{
            position: "absolute",
            inset: "1px 1px auto 1px",
            height: "52%",
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            background: "#e2e9e3",
            boxShadow: "inset 0 10px 30px rgba(0,0,0,0.08)",
          }}
        />

        {/* ── FRONT POCKET ── */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 20,
            background: "linear-gradient(175deg, #f7faf8 0%, #f1f5f2 100%)",
            borderRadius: "3px",
            border: "1px solid rgba(255,255,255,0.2)",
            boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
          }}
        >
          {/* Fold lines on pocket */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 400 276"
            preserveAspectRatio="none"
          >
            <path d="M0,276 L200,140 L400,276" fill="none" stroke="#cfdbd1" strokeWidth="1.5" />
            <path d="M0,0 L200,140 L0,276" fill="none" stroke="#cfdbd1" strokeWidth="0.5" opacity="0.4" />
            <path d="M400,0 L200,140 L400,276" fill="none" stroke="#cfdbd1" strokeWidth="0.5" opacity="0.4" />
          </svg>
        </div>

        {/* ── ENVELOPE FLAP ── uses scaleY for universal compatibility */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "54%",
            zIndex: 30,
            transformOrigin: "top center",
            transform: stage >= 2 ? "scaleY(-1)" : "scaleY(1)",
            transition: "transform 1000ms cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          {/* Flap front face */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              background: "linear-gradient(175deg, #f7faf8, #f1f5f2)",
              border: "1px solid #d2dbd3",
            }}
          >
            {/* Fold line on flap */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 400 148"
              preserveAspectRatio="none"
            >
              <path d="M0,0 L200,146 L400,0" fill="none" stroke="#cfdbd1" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            {/* Light reflection */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to bottom, rgba(255,255,255,0.2), transparent)",
                opacity: 0.5,
              }}
            />
          </div>
        </div>

        {/* ── WAX SEAL ── */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "54%",
            transform: `translate(-50%, -50%) ${stage >= 1 ? "scale(0) rotate(45deg)" : "scale(1) rotate(0deg)"}`,
            width: "60px",
            height: "60px",
            zIndex: 45,
            transition: "transform 400ms cubic-bezier(0.6, 0, 0.2, 1)",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(circle at 35% 35%, #4a6b5d, #2d4a3e 55%, #1b2e26)",
              borderRadius: "48% 52% 45% 55% / 50% 48% 52% 50%",
              boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
            }}
          />
          <span
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Playfair Display', serif",
              color: "rgba(253,251,247,0.9)",
              fontSize: "22px",
              fontStyle: "italic",
              userSelect: "none",
            }}
          >
            {brideName[0]}<span style={{ fontSize: "12px", opacity: 0.5, margin: "0 2px" }}>&</span>{groomName[0]}
          </span>
          {/* Light reflection on seal */}
          <div
            style={{
              position: "absolute",
              top: "8px",
              left: "14px",
              width: "20px",
              height: "10px",
              background: "rgba(255,255,255,0.1)",
              borderRadius: "50%",
              filter: "blur(3px)",
              transform: "rotate(-25deg)",
            }}
          />
        </div>

        {/* ── TAP HINT ── */}
        {stage === 0 && (
          <div
            style={{
              position: "absolute",
              bottom: "-60px",
              left: 0,
              right: 0,
              textAlign: "center",
            }}
          >
            <p
              style={{
                color: "#2d4a3e",
                fontSize: "clamp(0.8rem, 3vw, 0.95rem)",
                letterSpacing: "0.4em",
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontStyle: "italic",
                animation: "pulse 2s ease-in-out infinite",
              }}
            >
              — Koppints a megnyitáshoz —
            </p>
          </div>
        )}
      </div>

      {/* Pulse animation for the hint */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

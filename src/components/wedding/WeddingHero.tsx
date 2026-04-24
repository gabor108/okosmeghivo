import { useEffect, useRef, useState } from "react";
import cover from "@/assets/wedding-cover.jpg";

interface WeddingHeroProps {
  guestName?: string;
  brideName: string;
  groomName: string;
  date: string;
  location: string;
}

export function WeddingHero({
  brideName,
  groomName,
  date,
}: WeddingHeroProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const imgRef = useRef<HTMLImageElement | null>(null);
  // Rendered image rect (relative to its parent container) so we can
  // overlay the names exactly on the wreath's inner circle.
  const [imgBox, setImgBox] = useState<{ left: number; top: number; width: number; height: number } | null>(null);

  // Recompute the rendered box of the cover image whenever it loads or resizes.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const measure = () => {
      const img = imgRef.current;
      if (!img) return;
      const parent = img.parentElement;
      if (!parent) return;
      const ir = img.getBoundingClientRect();
      const pr = parent.getBoundingClientRect();
      setImgBox({
        left: ir.left - pr.left,
        top: ir.top - pr.top,
        width: ir.width,
        height: ir.height,
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (imgRef.current) ro.observe(imgRef.current);
    window.addEventListener("resize", measure);
    window.addEventListener("orientationchange", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("orientationchange", measure);
    };
  }, []);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setTilt({ x, y });
    };

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.beta && e.gamma) {
        const x = (e.gamma / 45) * 15;
        const y = ((e.beta - 45) / 45) * 15;
        setTilt({ x, y });
      }
    };

    if (typeof window !== "undefined") {
      window.addEventListener("mousemove", handleMove);
      window.addEventListener("deviceorientation", handleOrientation);
    }

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("deviceorientation", handleOrientation);
    };
  }, []);

  // Inner circle of the floral wreath, expressed as a fraction of the image.
  // The wreath sits near the center; the empty inner circle is ~58% of the image width.
  const WREATH_CENTER_Y = 0.50; // vertical center of wreath inside the image
  const WREATH_INNER_FRACTION = 0.58; // diameter as fraction of image width

  const innerDiameter = imgBox ? imgBox.width * WREATH_INNER_FRACTION : 0;
  const innerLeft = imgBox ? imgBox.left + (imgBox.width - innerDiameter) / 2 : 0;
  const innerTop = imgBox ? imgBox.top + imgBox.height * WREATH_CENTER_Y - innerDiameter / 2 : 0;

  return (
    <header className="relative h-[100dvh] w-full overflow-hidden bg-cream flex flex-col justify-between">
      {/* Dynamic blurred background to fill any gaps */}
      <div className="absolute inset-0 z-0">
        <img
          src={cover}
          aria-hidden="true"
          className="w-full h-full object-cover opacity-30 blur-2xl scale-110"
        />
      </div>

      <div className="relative z-10 w-full h-full flex flex-col">
        <div className="relative w-full flex-1 flex flex-col items-center justify-center px-4">
          <div
            className="relative w-full h-full flex items-center justify-center overflow-hidden animate-hero-float"
            style={{
              transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0)`,
              transition: "transform 0.2s ease-out",
            }}
          >
            <img
              ref={imgRef}
              src={cover}
              alt="Virágkoszorú Réka és Tibi esküvői meghívóján"
              onLoad={() => {
                // trigger a measure once the natural size is known
                const img = imgRef.current;
                if (!img) return;
                const parent = img.parentElement;
                if (!parent) return;
                const ir = img.getBoundingClientRect();
                const pr = parent.getBoundingClientRect();
                setImgBox({
                  left: ir.left - pr.left,
                  top: ir.top - pr.top,
                  width: ir.width,
                  height: ir.height,
                });
              }}
              className="max-w-full max-h-[85vh] w-auto h-auto object-contain animate-blur-in rounded-[2.5rem] shadow-sm"
              style={{
                filter: "blur(40px)",
                opacity: 0,
              }}
            />

            {/* Names + date — absolutely positioned to fit inside the wreath's inner circle */}
            {imgBox && (
              <div
                className="absolute pointer-events-none animate-in fade-in zoom-in-95 fill-mode-both"
                style={{
                  left: `${innerLeft}px`,
                  top: `${innerTop}px`,
                  width: `${innerDiameter}px`,
                  height: `${innerDiameter}px`,
                  animationDuration: "1200ms",
                  animationDelay: "800ms",
                }}
              >
                <div className="w-full h-full flex flex-col items-center justify-center text-center text-forest-deep">
                  <h1
                    className="font-serif font-medium leading-[0.9]"
                    style={{ fontSize: `${innerDiameter * 0.22}px` }}
                  >
                    {brideName}
                  </h1>
                  <span
                    className="font-serif italic text-sage my-1"
                    style={{ fontSize: `${innerDiameter * 0.10}px` }}
                  >
                    &amp;
                  </span>
                  <h1
                    className="font-serif font-medium leading-[0.9]"
                    style={{ fontSize: `${innerDiameter * 0.22}px` }}
                  >
                    {groomName}
                  </h1>

                  {/* Date row inside the wreath */}
                  <div
                    className="mt-2 flex items-center gap-2"
                    style={{ fontSize: `${innerDiameter * 0.055}px` }}
                  >
                    <span
                      className="bg-forest-deep/40"
                      style={{ height: "1px", width: `${innerDiameter * 0.10}px` }}
                    />
                    <svg
                      width={innerDiameter * 0.05}
                      height={innerDiameter * 0.05}
                      viewBox="0 0 24 24"
                      fill="none"
                      className="text-sage"
                      aria-hidden
                    >
                      <path
                        d="M12 3c1.5 2.5 4 3.5 4 6.5S13.5 15 12 15s-4-2.5-4-5.5S10.5 5.5 12 3z"
                        fill="currentColor"
                        opacity="0.7"
                      />
                    </svg>
                    <span
                      className="bg-forest-deep/40"
                      style={{ height: "1px", width: `${innerDiameter * 0.10}px` }}
                    />
                  </div>
                  <p
                    className="mt-2 font-serif uppercase"
                    style={{
                      fontSize: `${innerDiameter * 0.06}px`,
                      letterSpacing: "0.2em",
                    }}
                  >
                    {date}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Fixed scroll arrow */}
        <div className="absolute bottom-10 left-0 right-0 flex justify-center z-50">
          <button
            onClick={() => {
              const next = document.getElementById("welcome-section");
              next?.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex items-center justify-center text-forest-deep/30 hover:text-forest-deep/60 transition-colors cursor-pointer group animate-in fade-in fill-mode-both"
            style={{ animationDelay: "2800ms", animationDuration: "1000ms" }}
            aria-label="Görgess le a meghívóhoz"
          >
            <svg
              width="24"
              height="28"
              viewBox="0 0 18 24"
              fill="none"
              className="animate-bounce"
              aria-hidden="true"
            >
              <path
                d="M9 4v14m0 0l-6-6m6 6l6-6"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

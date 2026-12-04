"use client";

import Image from "next/image";
import NavBar from "../_components/NavBar";
import Footer from "../_components/Footer";
import { useEffect, useRef, useState } from "react";

// —————————————————————————————————————————————
// DATA — firms our members have placed at, by side of the street
// —————————————————————————————————————————————

// One combined collage (sell-side and buy-side together), laid out row by row.
// Tier sets the logo size: 1 = biggest (top firms) ... 4 = smallest.
type Logo = [src: string, tier: 1 | 2 | 3 | 4];

const TIER_WIDTH: Record<number, string> = {
  1: "w-[calc(50%-0.5rem)] md:w-[280px]",
  2: "w-[calc(50%-0.5rem)] md:w-[225px]",
  3: "w-[calc(33.333%-0.7rem)] md:w-[180px]",
  4: "w-[calc(33.333%-0.7rem)] md:w-[140px]",
};

const ROWS: Logo[][] = [
  [["/placement/cpec_goldman.png", 1], ["/placement/cpec_jpmchase.png", 1], ["/placement/cpec_ms.png", 1], ["/placement/cpec_citi.png", 2]],
  [["/placement/cpec_centerview.png", 1], ["/placement/cpec_lazard.png", 1], ["/placement/bdt.png", 1], ["/placement/cpec_jefferies.svg", 2]],
  [["/placement/cpec_bofa.png", 2], ["/placement/cpec_millennium.png", 2], ["/placement/cpec_ares.png", 2], ["/placement/cpec_rothschild.png", 3], ["/placement/cpec_ubs.png", 3]],
  [["/placement/cpec_barclays.svg", 3], ["/placement/cpec_deutsche.png", 3], ["/placement/cpec_wellsfargo.png", 3], ["/placement/cpec_blackrock.jpg", 3], ["/placement/cpec_odyssey_ip.png", 3], ["/placement/cpec_stepstone.png", 3]],
  [["/placement/cpec_tishman.jpg", 3], ["/placement/cpec_rbc.png", 4], ["/placement/cpec_macquarie.png", 4], ["/placement/cpec_soloman.png", 4], ["/placement/cpec_bcg.jpg", 4], ["/placement/cpec_kohlberg.png", 4], ["/placement/cpec_mdg.png", 4]],
  [["/placement/cpec_capitalone.png", 4], ["/placement/cpec_alpine_white.png", 4], ["/placement/cpec_bnp.png", 4], ["/placement/cpec_rosecliff.png", 4], ["/placement/cpec_convergent.png", 4]],
];

// CSS scale applied to the container div.
// Image uses Next.js fill + object-contain to fill the container.
// scale > 1  → zooms in (clips via overflow-hidden on card)
// scale < 1  → zooms out (shows more breathing room)
// Barclays SVG viewBox has been cropped so it no longer needs a large scale.
const SCALE: Record<string, string> = {
  // Summer 2027
  "/placement/cpec_ubs.png":        "scale-[0.8]",
  "/placement/cpec_jpmchase.png":   "scale-[1.1]",
  "/placement/cpec_deutsche.png":   "scale-[1.0]",
  "/placement/cpec_convergent.png": "scale-[1.35]",
  "/placement/cpec_odyssey_ip.png": "scale-[1.25]",
  "/placement/cpec_citi.png":       "scale-[1.15]",
  "/placement/cpec_ms.png":         "scale-[0.95]",
  "/placement/cpec_barclays.svg":   "scale-[1.05]",
  "/placement/cpec_jefferies.svg":  "scale-[0.7]",
  "/placement/cpec_bofa.png":       "scale-[1.9]",
  "/placement/bdt.png":             "scale-[0.85]",
  // Summer 2026 (citi/jpm already above)
  "/placement/cpec_wellsfargo.png": "scale-[1.4]",
  "/placement/cpec_goldman.png":    "scale-[1.3]",
  "/placement/cpec_lazard.png":     "scale-[0.72]",
  "/placement/cpec_bcg.jpg":        "scale-[1.2]",
  "/placement/cpec_centerview.png": "scale-[1.3]",
  "/placement/cpec_rothschild.png": "scale-[1.3]",
  "/placement/cpec_soloman.png":    "scale-[0.9]",
  "/placement/cpec_millennium.png": "scale-[0.75]",
  // Alumni
  "/placement/cpec_blackrock.jpg":  "scale-[1.1]",
  "/placement/cpec_ares.png":       "scale-[0.75]",
  "/placement/cpec_rbc.png":        "scale-[1.4]",
  "/placement/cpec_tishman.jpg":    "scale-[1.7]",
  "/placement/cpec_macquarie.png":  "scale-[0.95]",
};

// —————————————————————————————————————————————
export default function PlacementPageClient() {
  return (
    <>
      <NavBar forceSolid />

      {/* Banner */}
      <section
        className="relative w-full overflow-hidden"
        style={{ height: "68vh", minHeight: "380px", maxHeight: "680px" }}
      >
        <img
          src="/media/cpec_placementbanner.jpg"
          alt="City skyline banner"
          className="absolute inset-0 h-full w-full object-cover"
          decoding="async"
          loading="eager"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,.35), transparent)" }} />
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
          <h1
            className="text-white font-extrabold uppercase tracking-wide text-5xl md:text-7xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
            style={{ letterSpacing: "0.04em" }}
          >
            Placement
          </h1>
          <p className="mt-3 text-white/90 text-lg md:text-xl tracking-wide italic">
            Our members secure competitive roles at top firms worldwide
          </p>
        </div>
      </section>

      {/* Year groups */}
      <section className="mx-auto w-full max-w-7xl px-6 py-16 md:py-20 text-center">
        <Collage rows={ROWS} />
      </section>

      <Footer />
    </>
  );
}

// —————————————————————————————————————————————
// COLLAGE — fades in when scrolled into view
// —————————————————————————————————————————————
function Collage({ rows }: { rows: Logo[][] }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setShow(true); io.disconnect(); } },
      { threshold: 0, rootMargin: "0px 0px -15% 0px" }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  let n = 0;
  return (
    <div ref={ref} className="space-y-1 md:space-y-0">
      {rows.map((row, r) => (
        <div key={r} className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 md:gap-x-4">
          {row.map(([src, tier]) => {
            const i = n++;
            return (
              <div
                key={src}
                className={[
                  TIER_WIDTH[tier],
                  "transition-all duration-700 will-change-transform",
                  show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
                ].join(" ")}
                style={{ transitionDelay: show ? `${60 + i * 40}ms` : "0ms" }}
              >
                <LogoCard src={src} />
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

// —————————————————————————————————————————————
// LOGO CARD — restored original approach:
// Image fill + object-contain fills the card, then CSS scale on the
// container zooms in/out. overflow-hidden on the card clips the excess.
// —————————————————————————————————————————————
function LogoCard({ src }: { src: string }) {
  const scale = SCALE[src] ?? "";
  return (
    <div
      className="relative"
      style={{ aspectRatio: "3 / 1" }}
    >
      <div className={`absolute inset-0 flex items-center justify-center p-2 md:p-3 ${scale}`}>
        <Image
          src={src}
          alt="Placement logo"
          fill
          className="object-contain"
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 320px"
        />
      </div>
    </div>
  );
}

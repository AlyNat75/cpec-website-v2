"use client";

import Image from "next/image";
import NavBar from "../_components/NavBar";
import Footer from "../_components/Footer";
import { useEffect, useRef, useState } from "react";

// —————————————————————————————————————————————
// DATA — firms our members have placed at, by side of the street
// —————————————————————————————————————————————

// One combined collage (sell-side and buy-side together). The grid packs tiles
// densely, so bigger tiles (top firms) and smaller ones interlock like a collage.
// Tier sets the tile size: 1 = biggest ... 4 = smallest.
type Logo = [src: string, tier: 1 | 2 | 3 | 4];

const TIER_TILE: Record<number, string> = {
  1: "col-span-3 row-span-6",
  2: "col-span-3 row-span-4",
  3: "col-span-2 row-span-4",
  4: "col-span-2 row-span-3",
};

const LOGOS: Logo[] = [
  ["/placement/cpec_goldman.png", 1],
  ["/placement/bdt.png", 1],
  ["/placement/cpec_citi.png", 2],
  ["/placement/cpec_jpmchase.png", 1],
  ["/placement/cpec_blackrock.jpg", 2],
  ["/placement/cpec_ms.png", 1],
  ["/placement/cpec_ubs.png", 3],
  ["/placement/cpec_jefferies.svg", 2],
  ["/placement/cpec_centerview.png", 1],
  ["/placement/cpec_barclays.svg", 2],
  ["/placement/cpec_lazard.png", 1],
  ["/placement/cpec_bofa.png", 2],
  ["/placement/cpec_deutsche.png", 3],
  ["/placement/cpec_millennium.png", 2],
  ["/placement/cpec_wellsfargo.png", 3],
  ["/placement/cpec_ares.png", 2],
  ["/placement/cpec_rothschild.png", 2],
  ["/placement/cpec_rbc.png", 3],
  ["/placement/cpec_odyssey_ip.png", 3],
  ["/placement/cpec_stepstone.png", 3],
  ["/placement/cpec_tishman.jpg", 3],
  ["/placement/cpec_macquarie.png", 3],
  ["/placement/cpec_bnp.png", 3],
  ["/placement/cpec_bcg.jpg", 4],
  ["/placement/cpec_soloman.png", 4],
  ["/placement/cpec_kohlberg.png", 4],
  ["/placement/cpec_mdg.png", 4],
  ["/placement/cpec_capitalone.png", 4],
  ["/placement/cpec_alpine_white.png", 4],
  ["/placement/cpec_rosecliff.png", 4],
  ["/placement/cpec_convergent.png", 4],
];

// CSS scale applied to the container div.
// Image uses Next.js fill + object-contain to fill the container.
// scale > 1  → zooms in (clips via overflow-hidden on card)
// scale < 1  → zooms out (shows more breathing room)
// Barclays SVG viewBox has been cropped so it no longer needs a large scale.
const SCALE: Record<string, string> = {
  "/placement/cpec_odyssey_ip.png": "scale-[1.25]",
  "/placement/cpec_alpine_white.png": "scale-[1.3]",
  "/placement/cpec_kohlberg.png": "scale-[1.15]",
  "/placement/cpec_bcg.jpg": "scale-[1.4]",
  "/placement/cpec_capitalone.png": "scale-[1.3]",
  "/placement/cpec_mdg.png": "scale-[1.2]",
  "/placement/cpec_stepstone.png": "scale-[0.9]",
  // Summer 2027
  "/placement/cpec_ubs.png":        "scale-[0.8]",
  "/placement/cpec_jpmchase.png":   "scale-[1.1]",
  "/placement/cpec_deutsche.png":   "scale-[1.0]",
  "/placement/cpec_convergent.png": "scale-[1.35]",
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
      <section className="mx-auto w-full max-w-[88rem] px-4 md:px-8 py-14 md:py-20 text-center">
        <Collage logos={LOGOS} />
      </section>

      <Footer />
    </>
  );
}

// —————————————————————————————————————————————
// COLLAGE — fades in when scrolled into view
// —————————————————————————————————————————————
function Collage({ logos }: { logos: Logo[] }) {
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

  return (
    <div
      ref={ref}
      className="grid grid-cols-6 md:grid-cols-12 auto-rows-[16px] md:auto-rows-[26px] gap-x-3 gap-y-0 md:gap-x-5 md:gap-y-0 [grid-auto-flow:dense]"
    >
      {logos.map(([src, tier], i) => (
        <div
          key={src}
          className={[
            TIER_TILE[tier],
            "relative transition-all duration-700 will-change-transform",
            show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
          ].join(" ")}
          style={{ transitionDelay: show ? `${60 + i * 35}ms` : "0ms" }}
        >
          <div className={`absolute inset-0 ${SCALE[src] ?? ""}`}>
            <Image src={src} alt="Placement logo" fill className="object-contain p-1.5 md:p-2" sizes="(max-width: 768px) 50vw, 360px" />
          </div>
        </div>
      ))}
    </div>
  );
}

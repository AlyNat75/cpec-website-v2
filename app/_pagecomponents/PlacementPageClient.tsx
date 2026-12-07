"use client";

import Image from "next/image";
import NavBar from "../_components/NavBar";
import Footer from "../_components/Footer";
import { useEffect, useRef, useState } from "react";

// —————————————————————————————————————————————
// DATA — firms our members have placed at, by side of the street
// —————————————————————————————————————————————

// One combined collage (sell-side and buy-side together). Logos are trimmed to their
// ink (public/placement/tight) and sized by tier so each one covers a similar area
// whatever its shape: 1 = biggest (top firms) ... 4 = smallest.
type Logo = [src: string, tier: 1 | 2 | 3 | 4, ratio: number];

const TIER_AREA: Record<number, number> = { 1: 15500, 2: 10500, 3: 7000, 4: 5200 };
const TIER_MAX_H: Record<number, number> = { 1: 110, 2: 88, 3: 66, 4: 56 };

// Per-logo nudges for wordmarks that look heavier/lighter than their size suggests
const BOOST: Record<string, number> = {
  "/placement/tight/cpec_centerview.png": 1.6,
  "/placement/tight/cpec_lazard.png": 0.85,
  "/placement/tight/cpec_blackrock.png": 0.7,
  "/placement/cpec_jefferies.svg": 0.8,
  "/placement/cpec_barclays.svg": 1.45,
  "/placement/tight/cpec_millennium.png": 1.15,
};

function logoSize(src: string, tier: number, ratio: number) {
  let h = Math.sqrt((TIER_AREA[tier] * (BOOST[src] ?? 1)) / ratio);
  h = Math.min(h, TIER_MAX_H[tier]);
  return { w: Math.round(h * ratio), h: Math.round(h) };
}

const LOGOS: Logo[] = [
  ["/placement/tight/cpec_goldman.png", 1, 2.332],
  ["/placement/tight/bdt.png", 1, 4.867],
  ["/placement/tight/cpec_jpmchase.png", 1, 6.291],
  ["/placement/tight/cpec_centerview.png", 1, 5.814],
  ["/placement/tight/citi-2.png", 2, 1.538],
  ["/placement/tight/cpec_ms.png", 1, 6.152],
  ["/placement/tight/cpec_blackrock.png", 2, 6.264],
  ["/placement/tight/bofa-2.png", 2, 1.787],
  ["/placement/tight/cpec_ares.png", 2, 3.252],
  ["/placement/cpec_jefferies.svg", 2, 4.435],
  ["/placement/tight/cpec_lazard.png", 1, 5.203],
  ["/placement/tight/cpec_ubs.png", 3, 2.729],
  ["/placement/tight/cpec_deutsche.png", 3, 1.274],
  ["/placement/cpec_barclays.svg", 2, 6.222],
  ["/placement/tight/cpec_bcg.png", 4, 4.399],
  ["/placement/tight/cpec_millennium.png", 2, 6.919],
  ["/placement/tight/cpec_rbc.png", 3, 2.522],
  ["/placement/tight/cpec_wellsfargo.png", 3, 9.56],
  ["/placement/tight/cpec_rothschild.png", 2, 5.289],
  ["/placement/tight/columbia-business-school.png", 3, 1.936],
  ["/placement/tight/cpec_odyssey_ip.png", 3, 5.858],
  ["/placement/tight/cpec_macquarie.png", 3, 5.04],
  ["/placement/tight/cpec_stepstone.png", 3, 5.622],
  ["/placement/tight/cpec_mdg.png", 4, 1.679],
  ["/placement/tight/cpec_tishman.png", 3, 4.918],
  ["/placement/tight/cpec_soloman.png", 4, 5.57],
  ["/placement/tight/cpec_bnp.png", 3, 4.49],
  ["/placement/tight/cpec_kohlberg.png", 4, 2.746],
  ["/placement/tight/cpec_capitalone.png", 4, 2.691],
  ["/placement/tight/cpec_alpine_white.png", 4, 10.25],
  ["/placement/tight/cpec_rosecliff.png", 4, 9.176],
  ["/placement/tight/cpec_convergent.png", 4, 1.729],
];


// —————————————————————————————————————————————
export default function PlacementPageClient() {
  return (
    <>
      <NavBar forceSolid />

      {/* Banner */}
      <section
        className="relative w-full overflow-hidden"
        style={{ height: "68vh", minHeight: "23.75rem", maxHeight: "42.5rem" }}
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
    <div ref={ref} className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 md:gap-x-9 md:gap-y-6">
      {logos.map(([src, tier, ratio], i) => {
        const { w, h } = logoSize(src, tier, ratio);
        return (
          <Image
            key={src}
            src={src}
            alt=""
            width={w}
            height={h}
            unoptimized={src.endsWith(".svg")}
            className={[
              "h-auto max-w-[42vw] md:max-w-none object-contain transition-all duration-700 will-change-transform",
              show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
            ].join(" ")}
            style={{ width: w, transitionDelay: show ? `${60 + i * 35}ms` : "0ms" }}
          />
        );
      })}
    </div>
  );
}

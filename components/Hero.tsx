"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      // If the user scrolls down further than 1 viewport height (plus a tiny 50px buffer),
      // the Colosseum has completely covered this section.
      if (window.scrollY > window.innerHeight + 50) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };

    // Passive listener for better scroll performance
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Check initial position in case the user refreshes halfway down the page
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ── UNMOUNT LOGIC ──
  // If it's not visible, return null. This completely removes the nodes from the DOM,
  // freeing up GPU/CPU resources while the user explores the rest of the site.
  if (!isVisible) return null;

  return (
    <section className="fixed pt-0 md:pt-36 inset-0 w-full h-screen bg-black z-0 overflow-hidden flex flex-col items-center">
      {/* ── Background Texture ── */}
      <div
        className="absolute inset-0 opacity-100 pointer-events-none"
        style={{
          backgroundImage: "url('/bg.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* ── Mascot & Text Stage ── */}
      <div className="relative w-full md:w-auto h-[70vh] md:h-[85vh] mt-[8vh] md:mt-[5vh] flex justify-center items-end">
        {/* Mascot Wrapper */}
        <div
          className="relative h-full aspect-[4/5] md:aspect-square flex justify-center"
          style={{
            filter:
              "drop-shadow(0 0 1px #d38c11ff) drop-shadow(0 0 5px rgba(255,255,255,0.25))",
          }}
        >
          <Image
            src="/mascot.webp"
            alt="Raid Arena Lion"
            fill
            sizes="(max-width: 768px) 100vw, 800px"
            className="scale-[0.85] md:scale-[1.6] md:translate-y-[20%] object-contain object-top select-none"
            priority
          />

          {/* ── THE LOCKED TEXT ── */}
          <div
            className="absolute top-[30%] md:top-[35%] left-1/2 -translate-x-1/2 w-[180%] md:w-[220%] flex flex-col items-center text-center pointer-events-none"
            style={{
              filter:
                "drop-shadow(0 0 10px #d38c11ff) drop-shadow(0 0 30px rgba(255,255,255,0.25))",
            }}
          >
            <h1 className="flex flex-col gap-0 font-custom ">
              <span className="text-[clamp(1.3rem,8vw,4rem)] font-custom text-white uppercase tracking-tighter leading-[0.8] drop-shadow-2xl">
                Competition Market
              </span>
              <span className="text-[clamp(1.3rem,8vw,4rem)] font-custom text-sand-gradient uppercase tracking-tighter leading-[1.2] drop-shadow-2xl">
                on Solana
              </span>
            </h1>
          </div>
        </div>
      </div>

      {/* ── Overlays ── */}
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-black to-transparent z-10" />
    </section>
  );
}

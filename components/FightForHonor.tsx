"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// ─── Component ──────────────────────────────────────────────────────────────

export default function FightForHonor() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    
    // Safety refresh for massive layout shifts (like inspector toggles)
    const handleResize = () => {
      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 500);
    };
    window.addEventListener("resize", handleResize);
    
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useGSAP(
    () => {
      if (!mounted || !wrapperRef.current) return;

      const mm = gsap.matchMedia();
      const wrapper = wrapperRef.current;
      const header = wrapper.querySelector<HTMLElement>("[data-header]");
      const cardsWrap = wrapper.querySelector<HTMLElement>("[data-cards]");
      const cards = wrapper.querySelectorAll<HTMLElement>("[data-card]");
      const fronts = wrapper.querySelectorAll<HTMLElement>("[data-front]");
      const backs = wrapper.querySelectorAll<HTMLElement>("[data-back]");

      if (!header || !cardsWrap || cards.length === 0) return;

      // Define separate blocks for Mobile and Desktop to force hard reset on breakpoint cross
      mm.add({
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)"
      }, (context) => {
        const { isDesktop } = context.conditions as { isDesktop: boolean };
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapper,
            start: "top top",
            end: "+=3000",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Phase 0: Header fades in
        tl.fromTo(
          header,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.1 },
          0
        );

        // Phase 1: Scale the cards group down
        tl.fromTo(
          cardsWrap,
          { scale: 1.15 },
          { scale: 1, duration: 0.2, ease: "none" },
          0.1
        );

        // Adjust variables based on mobile vs desktop for cleaner transitions
        // MOBILE: Fan out UP and DOWN (vertically)
        // DESKTOP: Fan out LEFT and RIGHT (horizontally)
        const xPercents = isDesktop ? [-18, 0, 18] : [0, 0, 0];
        const yPercents = isDesktop ? [-5, 0, -5] : [-110, 0, 110];
        const rotationsY = [180 + 15, 180, 180 - 15];
        const rotationsZ = isDesktop ? [-5, 0, 5] : [0, 0, 0];
        
        // Use standard 12px radii for mobile since they aren't "fused" horizontally
        const initialRadii = isDesktop 
          ? ["12px 0 0 12px", "0", "0 12px 12px 0"] 
          : ["12px", "12px", "12px"];

        cards.forEach((card, i) => {
          const startX = isDesktop ? (i === 0 ? 1 : i === 2 ? -1 : 0) : 0;
          const frontBg = fronts[i].querySelector("div");

          // Force reset on creation
          gsap.set(card, {
            x: startX,
            y: 0,
            borderRadius: initialRadii[i],
            zIndex: i === 1 ? 10 : 1,
            transform: "none", // Clear any "stuck" transforms
            rotateY: 0,
            rotateZ: 0,
            xPercent: 0,
            yPercent: 0
          });

          // Set background slicing dynamically (Always horizontal for the lion)
          if (frontBg) {
            gsap.set(frontBg, {
              backgroundSize: "300% 100%",
              backgroundPosition: ["0% center", "50% center", "100% center"][i]
            });
          }

          gsap.set(fronts[i], { borderRadius: initialRadii[i] });
          gsap.set(backs[i], { opacity: 1 });

          tl.to(card, {
            xPercent: xPercents[i],
            yPercent: yPercents[i],
            rotateY: rotationsY[i],
            rotateZ: rotationsZ[i],
            borderRadius: "12px",
            boxShadow: i === 1 ? "0 25px 50px -12px rgba(0,0,0,0.5)" : "0 10px 30px -10px rgba(0,0,0,0.5)",
            duration: 1,
            ease: "power2.inOut"
          }, 0.3);

          tl.to(fronts[i], {
            borderRadius: "12px",
            duration: 1,
            ease: "power2.inOut"
          }, 0.3);
        });

        return () => {
          // Explicit cleanup for the timeline and its children
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: wrapperRef, dependencies: [mounted] }
  );

  if (!mounted) return <div className="h-screen bg-black" />;

  const FRAMER_IMAGE = "/card-bg.webp";
  const NOISE_IMAGE = "url('https://framerusercontent.com/images/6mcf62RlDfRfU61Yg5vb2pefpi4.png?width=256')";

  return (
    <div
      ref={wrapperRef}
      id="fight-for-honor"
      className="relative w-full h-screen bg-black overflow-hidden flex flex-col justify-center"
      style={{ perspective: "1200px" }}
    >
      {/* Header */}
      <div
        data-header
        className="absolute top-[8%] left-1/2 -translate-x-1/2 text-center z-10 opacity-0 framer-wkudyk w-full px-4"
        style={{ willChange: "transform", transform: "translateY(30px)" }}
      >
        <p className="font-display text-[10px] md:text-xs uppercase tracking-[0.4em] text-amber-400/60 mb-2 md:mb-4">
          The Arena Awaits
        </p>
        <div className="framer-1pi7hq9" style={{ transform: "none" }}>
          <p dir="auto" className="framer-text font-custom text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-sand-gradient uppercase tracking-widest px-2 drop-shadow-2xl">
            Fight For Honor
          </p>
        </div>
      </div>

      {/* Cards group */}
      <div
        data-cards
        className="framer-19s838x absolute top-[58%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col md:flex-row items-center justify-center w-[85vw] h-[140px] sm:h-[160px] md:h-auto md:w-[500px] lg:w-[700px] xl:w-[800px]"
        style={{ transformStyle: "preserve-3d" }}
      >

        {/* CARD 1 */}
        <div data-card className="absolute inset-0 md:relative md:flex-1 h-full min-h-[140px] sm:min-h-[160px] md:min-h-[350px]" style={{ willChange: "transform", transformStyle: "preserve-3d" }}>
          <div data-front className="absolute inset-0 overflow-hidden" style={{ willChange: "auto", backfaceVisibility: "hidden" }}>
            <div className="absolute inset-0" style={{ backgroundImage: `url('${FRAMER_IMAGE}')`, backgroundSize: "300% 100%", backgroundPosition: "0% center" }} />
          </div>
          <div data-back className="absolute inset-0 flex flex-col justify-end p-2 sm:p-4 md:p-8 opacity-0" style={{ background: "#FFDEA4", borderRadius: "12px", boxShadow: "rgba(255, 255, 255, 0.25) 0px 2px 2px 0px inset", transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}>
            <div className="absolute inset-0 opacity-5 rounded-[inherit]" style={{ backgroundImage: NOISE_IMAGE, backgroundRepeat: "repeat", backgroundPosition: "left top", backgroundSize: "256px" }}></div>
            <div className="absolute inset-0 border-4 border-double border-[#652500]/30 rounded-xl m-2 pointer-events-none" />
            <div className="relative z-10 flex flex-col text-left px-2 mb-2">
              <div className="mb-1 sm:mb-2 md:mb-4 text-sm sm:text-2xl md:text-4xl text-[#652500] drop-shadow-md">🏛️</div>
              <p className="font-display text-xs sm:text-xl md:text-2xl lg:text-3xl font-black uppercase text-[#652500] leading-tight tracking-wider">Going</p>
              <p className="font-display text-xs sm:text-xl md:text-2xl lg:text-3xl font-black uppercase text-[#652500] leading-tight mb-0.5 sm:mb-2 md:mb-3 tracking-wider">Zero to One</p>
              <p className="text-[#652500]/80 text-[6px] sm:text-[10px] md:text-sm leading-relaxed font-display font-medium">If you&apos;re navigating a new business unit, or a new venture entirely, or breaking into a new market</p>
            </div>
            <div className="mt-1 sm:mt-4 md:mt-6 w-4 sm:w-8 md:w-12 h-[1px] md:h-0.5 bg-black/20 rounded-full relative z-10 mx-2" />
          </div>
        </div>

        {/* CARD 2 */}
        <div data-card className="absolute inset-0 md:relative md:flex-1 h-full min-h-[240px] sm:min-h-[350px] md:min-h-[350px]" style={{ willChange: "transform", transformStyle: "preserve-3d" }}>
          <div data-front className="absolute inset-0 overflow-hidden" style={{ willChange: "auto", backfaceVisibility: "hidden" }}>
            <div className="absolute inset-0" style={{ backgroundImage: `url('${FRAMER_IMAGE}')`, backgroundSize: "300% 100%", backgroundPosition: "50% center" }} />
          </div>
          <div data-back className="absolute inset-0 flex flex-col justify-end p-2 sm:p-4 md:p-8 opacity-0" style={{ background: "#E69E22", borderRadius: "12px", boxShadow: "rgba(255, 255, 255, 0.25) 0px 2px 2px 0px inset", transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}>
            <div className="absolute inset-0 opacity-5 rounded-[inherit]" style={{ backgroundImage: NOISE_IMAGE, backgroundRepeat: "repeat", backgroundPosition: "left top", backgroundSize: "256px" }}></div>
            <div className="absolute inset-0 border-4 border-double border-[#652500]/30 rounded-xl m-2 pointer-events-none" />
            <div className="relative z-10 flex flex-col text-left px-2 mb-2">
              <div className="mb-1 sm:mb-2 md:mb-4 text-sm sm:text-2xl md:text-4xl text-[#652500] drop-shadow-md">⚔️</div>
              <p className="font-display text-xs sm:text-xl md:text-2xl lg:text-3xl font-black uppercase text-[#652500] leading-tight tracking-wider">Scaling from</p>
              <p className="font-display text-xs sm:text-xl md:text-2xl lg:text-3xl font-black uppercase text-[#652500] leading-tight mb-0.5 sm:mb-2 md:mb-3 tracking-wider">One to N</p>
              <p className="text-[#652500]/80 text-[6px] sm:text-[10px] md:text-sm leading-relaxed font-display font-medium">If you&apos;ve achieved Product/ Service Market Fit, and are looking to scale your business to new heights</p>
            </div>
            <div className="mt-1 sm:mt-4 md:mt-6 w-4 sm:w-8 md:w-12 h-[1px] md:h-0.5 bg-[#652500]/20 rounded-full relative z-10 mx-2" />
          </div>
        </div>

        {/* CARD 3 */}
        <div data-card className="absolute inset-0 md:relative md:flex-1 h-full min-h-[240px] sm:min-h-[350px] md:min-h-[350px]" style={{ willChange: "transform", transformStyle: "preserve-3d" }}>
          <div data-front className="absolute inset-0 overflow-hidden" style={{ willChange: "auto", backfaceVisibility: "hidden" }}>
            <div className="absolute inset-0" style={{ backgroundImage: `url('${FRAMER_IMAGE}')`, backgroundSize: "300% 100%", backgroundPosition: "100% center" }} />
          </div>
          <div data-back className="absolute inset-0 flex flex-col justify-end p-2 sm:p-4 md:p-8 opacity-0" style={{ background: "#652500", borderRadius: "12px", boxShadow: "rgba(255, 255, 255, 0.25) 0px 2px 2px 0px inset", transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}>
            <div className="absolute inset-0 opacity-5 rounded-[inherit]" style={{ backgroundImage: NOISE_IMAGE, backgroundRepeat: "repeat", backgroundPosition: "left top", backgroundSize: "256px" }}></div>
            <div className="absolute inset-0 border-4 border-double border-[#FFDEA4]/30 rounded-xl m-2 pointer-events-none" />
            <div className="relative z-10 flex flex-col text-left px-2 mb-2">
              <div className="mb-1 sm:mb-2 md:mb-4 text-sm sm:text-2xl md:text-4xl text-[#FFDEA4] drop-shadow-md">🛡️</div>
              <p className="font-display text-xs sm:text-xl md:text-2xl lg:text-3xl font-black uppercase text-[#FFDEA4] leading-tight tracking-wider">Need Quick</p>
              <p className="font-display text-xs sm:text-xl md:text-2xl lg:text-3xl font-black uppercase text-[#FFDEA4] leading-tight mb-0.5 sm:mb-2 md:mb-3 tracking-wider">Solutions</p>
              <p className="text-[#FFDEA4]/80 text-[6px] sm:text-[10px] md:text-sm leading-relaxed font-display font-medium">If you know exactly what you want and need a team that can step in and quickly help you with it</p>
            </div>
            <div className="mt-1 sm:mt-4 md:mt-6 w-4 sm:w-8 md:w-12 h-[1px] md:h-0.5 bg-[#FFDEA4]/20 rounded-full relative z-10 mx-2" />
          </div>
        </div>

      </div>
    </div>
  );
}

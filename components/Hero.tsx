"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const colosseumRef = useRef<HTMLDivElement>(null);
  const stageOneContentRef = useRef<HTMLDivElement>(null);
  const stageTwoContentRef = useRef<HTMLDivElement>(null);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useGSAP(
    () => {
      if (!mounted) return;

      // Create the master timeline for Section 1
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "+=600",
          pin: sectionRef.current, // Pin the actual content section
          scrub: 1,
          anticipatePin: 1,
        },
      });

      // 1. Slide the Colosseum curtain up
      tl.to(colosseumRef.current, { y: "-100%", ease: "none" }, 0)
        // 2. Fade Stage 1 out halfway through the curtain slide
        .to(stageOneContentRef.current, { opacity: 0, duration: 0.2 }, 0.4)
        // 3. Fade Stage 2 in inside the rising arena
        .fromTo(
          stageTwoContentRef.current,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 0.4 },
          0.6,
        );

      // Refresh triggers to ensure Section 2 calculates its start point correctly
      ScrollTrigger.refresh();
    },
    { scope: triggerRef, dependencies: [mounted] },
  );

  if (!mounted) return <div className="h-screen bg-black" />;

  return (
    <div ref={triggerRef} className="relative w-full">
      <section
        ref={sectionRef}
        className="relative w-full h-screen overflow-hidden bg-[#606060]"
        style={{
          backgroundImage: "url('/bg.webp')",
          backgroundSize: "contain",
          backgroundPosition: "center",
        }}
      >
        {/* STAGE 1: Mascot & Locked Text */}
        <div ref={stageOneContentRef} className="absolute inset-0 z-10">
          <div
            className="absolute inset-x-0 bottom-0 flex justify-center origin-bottom pointer-events-none"
            style={{ height: "80vh" }}
          >
            <Image
              src="/mascot.webp"
              alt="Mascot"
              width={1000}
              height={1000}
              className="object-contain object-bottom h-full w-auto"
              style={{
                filter:
                  "drop-shadow(0 0 1px #fff) drop-shadow(0 0 15px rgba(255,255,255,0.3))",
              }}
              priority
            />
            <div className="absolute bottom-[42%] z-20 flex flex-col items-center text-center px-6">
              <div className="text-3xl md:text-6xl uppercase font-bold text-white leading-tight">
                Competition Market
              </div>
              <div className="text-3xl md:text-6xl uppercase font-bold text-sand-gradient leading-tight">
                on Solana
              </div>
            </div>
          </div>
        </div>

        {/* COLOSSEUM CURTAIN (200% Scaled) */}
        <div
          ref={colosseumRef}
          className="absolute scale-[1.8] top-full left-0 w-full h-screen z-20 pointer-events-none"
        >
          <div className="relative w-full h-full overflow-hidden ">
            <Image
              src="/colosseum.webp"
              alt="Colosseum Arena"
              fill
              style={{ transform: "" }}
              className="object-cover "
            />
            {/* STAGE 2 CONTENT */}
          </div>
        </div>

        <div className="absolute inset-0 z-50 pointer-events-none opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
      </section>
    </div>
  );
}

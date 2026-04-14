"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const HIGHLIGHTS = [
  "Competition Market",
  "Solana",
  "Whale Games",
  "retail degens",
  "shrimp",
  "gamify",
  "raids",
  "degens!",
];

const PARAGRAPHS = [
  "Raid Arena - is a Competition Market for Solana Communities.",
  "A novel concept combining predictions with social collaboration. Whale Games, but for retail degens. Our Competition Market is a toy for token communities allowing them to gamify their raids.",
  "Raid Arena is a place where even a shrimp can play whale games. Get ready to unleash your content's potential, play to win and collaborate with your fellow degens!",
];

export default function About() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  const p1Ref = useRef<HTMLParagraphElement>(null);
  const p2Ref = useRef<HTMLParagraphElement>(null);
  const p3Ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "+=3000",
          scrub: 1, // Keeps the motion smooth
          pin: pinRef.current,
          anticipatePin: 1,
          // ── THE MAGIC FIX: Magnetic Snapping ──
          snap: {
            snapTo: "labels", // Snaps to the labels we define below
            duration: { min: 0.2, max: 0.6 }, // How fast it auto-corrects
            delay: 0.1, // Waits 0.1s after user stops scrolling before snapping
            ease: "power1.inOut",
          },
        },
      });

      // ── LABEL 1: Paragraph 1 is perfectly clear ──
      tl.addLabel("p1-clear", 0);

      // Dim the lights
      tl.to(
        pinRef.current,
        { backgroundColor: "#0d0c0a", duration: 1, ease: "none" },
        0,
      );

      // 1. P1: Flies past the screen
      tl.to(
        p1Ref.current,
        {
          scale: 4,
          opacity: 0,
          filter: "blur(15px)",
          duration: 1,
          ease: "power2.in",
        },
        0,
      );

      // 2. P2: Comes into focus
      tl.to(
        p2Ref.current,
        {
          scale: 1,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1,
          ease: "power1.out",
        },
        0.5,
      );

      // ── LABEL 2: Paragraph 2 is perfectly clear ──
      tl.addLabel("p2-clear", 1.5);

      // P2: Flies past
      tl.to(
        p2Ref.current,
        {
          scale: 4,
          opacity: 0,
          filter: "blur(15px)",
          duration: 1,
          ease: "power2.in",
        },
        2,
      );

      // 3. P3: Slams into focus and locks
      tl.to(
        p3Ref.current,
        {
          scale: 1,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.5,
          ease: "power3.out",
        },
        2.5,
      );

      // ── LABEL 3: Paragraph 3 is perfectly clear ──
      tl.addLabel("p3-clear", 4);
    },
    { scope: triggerRef },
  );

  const renderHighlightedText = (text: string) => {
    let result = text;
    HIGHLIGHTS.forEach((word) => {
      const regex = new RegExp(`(${word})`, "gi");
      result = result.replace(
        regex,
        `<span class="text-sand-gradient font-bold drop-shadow-[0_0_8px_rgba(205,176,130,0.5)]">$1</span>`,
      );
    });
    return <span dangerouslySetInnerHTML={{ __html: result }} />;
  };

  return (
    <div id="about" className="relative w-full z-10 font-custom">
      <div ref={triggerRef} className="relative w-full">
        <div
          ref={pinRef}
          className="w-full h-screen bg-[#000] flex flex-col items-center justify-center overflow-hidden relative"
        >
          {/* CSS Embers */}
          <div className="absolute inset-0 pointer-events-none opacity-40">
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-amber-500 rounded-full animate-ember"
                style={{
                  left: `${(i * 37) % 100}%`,
                  top: `${(i * 61) % 100}%`,
                  animationDelay: `${(i * 2.3) % 5}s`,
                  animationDuration: `${3 + (i % 4)}s`,
                  boxShadow: "0 0 10px 2px rgba(245, 158, 11, 0.8)",
                }}
              />
            ))}
          </div>

          <div className="relative w-full max-w-5xl px-6 flex items-center justify-center h-full">
            {/* Paragraph 1 */}
            <p
              ref={p1Ref}
              className="absolute text-3xl md:text-6xl font-custom text-center leading-tight text-white w-full"
              style={{ willChange: "transform, opacity, filter" }}
            >
              {renderHighlightedText(PARAGRAPHS[0])}
            </p>

            {/* Paragraph 2 */}
            <p
              ref={p2Ref}
              className="absolute text-xl md:text-4xl text-center leading-relaxed font-light text-white/90 w-full font-custom"
              style={{
                opacity: 0,
                scale: 0.3,
                filter: "blur(10px)",
                willChange: "transform, opacity, filter",
              }}
            >
              {renderHighlightedText(PARAGRAPHS[1])}
            </p>

            {/* Paragraph 3 */}
            <p
              ref={p3Ref}
              className="absolute text-2xl md:text-5xl font-custom text-center leading-tight font-medium text-white w-full"
              style={{
                opacity: 0,
                scale: 0.3,
                filter: "blur(10px)",
                willChange: "transform, opacity, filter",
              }}
            >
              {renderHighlightedText(PARAGRAPHS[2])}
            </p>
          </div>

          <div className="absolute inset-0 z-50 pointer-events-none opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
        </div>
      </div>

      {/* Ember Animation Keyframes */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes ember {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateY(-150px) scale(0.5); opacity: 0; }
        }
        .animate-ember {
          animation-name: ember;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
      `,
        }}
      />
    </div>
  );
}

"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const mascotRef = useRef<HTMLDivElement>(null);
  const colosseumRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const vignetteRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=1800",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      // 1. Text layer: translate up and fade out
      tl.to(
        textRef.current,
        { y: -120, opacity: 0, ease: "power2.in", duration: 1 },
        0,
      );

      // 2. Mascot: scale down and sink slightly (camera pullback)
      tl.to(
        mascotRef.current,
        { scale: 0.6, y: 120, ease: "power1.inOut", duration: 2 },
        0,
      );

      // 3. Colosseum: scale down from 1.5 and fade fully in
      tl.to(
        colosseumRef.current,
        { scale: 1, opacity: 1, ease: "power1.inOut", duration: 2 },
        0,
      );

      // 4. Vignette fades out as colosseum reveals
      tl.to(
        vignetteRef.current,
        { opacity: 0, duration: 1.5 },
        0.5,
      );

      // 5. Theme shift: dark → Colosseum sand
      tl.to(
        containerRef.current,
        { backgroundColor: "#CDB082", ease: "none", duration: 2 },
        0.3,
      );
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative w-full h-screen overflow-hidden bg-neutral-950"
    >
      {/* ── Layer 0: Deep bg colosseum (starts at 1.5× scale, opacity 0) ── */}
      <div
        ref={colosseumRef}
        className="absolute inset-0 z-0 origin-bottom opacity-0"
        style={{ transform: "scale(1.5)" }}
      >
        <Image
          src="/colosseum.webp"
          alt="Roman Colosseum — the arena awaits"
          fill
          className="object-cover object-bottom"
          priority
          sizes="100vw"
        />
        {/* Sand color overlay that softens the colosseum on reveal */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#CDB082]/40 via-transparent to-transparent" />
      </div>

      {/* ── Layer 1: Vignette (dark frame, fades as colosseum reveals) ── */}
      <div
        ref={vignetteRef}
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(10,10,10,0.85) 100%)",
        }}
      />

      {/* ── Layer 2: Mascot (hero pose, anchored to bottom center) ── */}
      <div
        ref={mascotRef}
        className="absolute inset-x-0 bottom-0 z-10 flex justify-center origin-bottom"
        style={{ height: "85vh" }}
      >
        <Image
          src="/mascot.webp"
          alt="Raid Arena Gladiator Mascot"
          width={900}
          height={1100}
          className="object-contain object-bottom h-full w-auto"
          priority
          sizes="(max-width: 768px) 90vw, 60vw"
        />
      </div>

      {/* ── Layer 3: Ambient light behind mascot ── */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 z-[9] w-[600px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center bottom, rgba(205,176,130,0.25) 0%, transparent 70%)",
        }}
      />

      {/* ── Layer 4: Typography (upper third, above mascot) ── */}
      <div
        ref={textRef}
        className="absolute inset-x-0 top-[12%] z-20 flex flex-col items-center text-center px-6"
      >
        {/* Soft dark glow behind text for contrast */}
        <div
          className="absolute inset-0 -z-10 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at center, rgba(10,10,10,0.55) 0%, transparent 100%)",
          }}
        />

        {/* Label */}
        <p className="font-display text-xs md:text-sm uppercase tracking-[0.35em] text-amber-400/80 mb-4 font-medium">
          Enter the Arena
        </p>

        {/* Main heading */}
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-black text-white uppercase leading-[0.95] tracking-tight drop-shadow-2xl">
          Competition
          <br />
          Market
          <br />
          <span className="text-sand-gradient">On Solana</span>
        </h1>

        {/* Sub-label */}
        <p className="mt-6 text-white/60 text-sm md:text-base max-w-xs md:max-w-sm leading-relaxed font-sans">
          Stake your predictions. Fight for honor. Claim victory.
        </p>

        {/* CTA */}
        <a
          href="#about"
          aria-label="Learn more about Raid Arena"
          className="mt-10 relative inline-flex items-center gap-3 px-8 py-3.5 font-display text-sm uppercase tracking-widest text-amber-400 border border-amber-400/50 rounded-full transition-all duration-300 hover:border-amber-400 hover:shadow-[0_0_20px_rgba(245,158,11,0.35)] hover:text-white group"
        >
          <span>Discover the Arena</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            className="transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          >
            <path
              d="M1 7h12M7 1l6 6-6 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>

      {/* ── Layer 5: Scroll indicator ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none">
        <p className="font-display text-[10px] uppercase tracking-[0.3em] text-white/40">
          Scroll
        </p>
        <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
      </div>
    </section>
  );
}

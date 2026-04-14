"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// ─── Timeline Data ──────────────────────────────────────────────────────────

interface TimelineNode {
  id: string;
  year: string;
  era: string;
  title: string;
  body: string;
  icon: string;
}

const TIMELINE: TimelineNode[] = [
  {
    id: "ancient-rome",
    year: "44 BC",
    era: "Ancient Rome",
    title: "The First Bets",
    body: "Roman citizens wagered on gladiatorial outcomes in the Colosseum. Prediction and honor were intertwined — to guess wrong was to shame your bloodline.",
    icon: "🏛️",
  },
  {
    id: "voc-lloyds",
    year: "1602",
    era: "VOC & Lloyd's",
    title: "Formal Contracts",
    body: "The Dutch East India Company introduced formalized prediction contracts on cargo and trade routes. Risk became a tradable market.",
    icon: "⚓",
  },
  {
    id: "intrade-iowa",
    year: "1993",
    era: "Intrade & Iowa EMK",
    title: "Markets Born",
    body: "The Iowa Electronic Markets formalized prediction markets for political events, proving crowds held predictive power beyond any single expert.",
    icon: "🏆",
  },
  {
    id: "augur-crypto",
    year: "2015",
    era: "Augur & Polymarket",
    title: "On-Chain Era",
    body: "Augur brought decentralized prediction to Ethereum. Polymarket refined the UX. But trust, speed, and cost remained unsolved — until Solana.",
    icon: "₿",
  },
  {
    id: "raid-arena",
    year: "2024",
    era: "Raid Arena",
    title: "Honor Enters the Chain",
    body: "Raid Arena merges the gladiatorial spirit of ancient Rome with the immutable ledger of Solana. Compete. Predict. Conquer. The arena never closes.",
    icon: "⚔️",
  },
];

const STOIC_QUOTE = {
  text: "The impediment to action advances action. What stands in the way becomes the way.",
  author: "Marcus Aurelius",
};

// X offsets mapped to perfectly match the vertical arc of the SVG
const X_OFFSETS = [76, 44, 33, 44, 76];

// ─── Component ──────────────────────────────────────────────────────────────

export default function History() {
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapperRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const { contextSafe } = useGSAP();

  // ── GSAP Animations ──

  // Scroll pinning to advance timeline
  useGSAP(
    () => {
      if (!wrapperRef.current) return;
      ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: "top top",
        end: "+=4000", // Stuck for 4000px of scrolling
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          let newIndex = Math.floor(self.progress * TIMELINE.length);
          if (newIndex >= TIMELINE.length) newIndex = TIMELINE.length - 1;
          setActiveIndex(newIndex);
        }
      });
    },
    { scope: wrapperRef }
  );

  // Animate the card content when the active index changes
  useEffect(() => {
    if (!cardRef.current) return;

    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 20, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power2.out" },
    );
  }, [activeIndex]);

  // Animate the glowing orb perfectly to the active dot's coordinates
  useEffect(() => {
    if (!glowRef.current) return;

    // Exact mathematical positioning
    const yPos = 10 + activeIndex * (80 / (TIMELINE.length - 1));
    const xPos = X_OFFSETS[activeIndex];

    gsap.to(glowRef.current, {
      top: `${yPos}%`,
      left: `${xPos}%`,
      duration: 0.6,
      ease: "power3.inOut",
    });
  }, [activeIndex]);

  // ── Handlers ──

  const handleNext = contextSafe(() => {
    setActiveIndex((prev) => Math.min(prev + 1, TIMELINE.length - 1));
  });

  const handlePrev = contextSafe(() => {
    setActiveIndex((prev) => Math.max(prev - 1, 0));
  });

  const handleDotClick = contextSafe((index: number) => {
    setActiveIndex(index);
  });

  const activeNode = TIMELINE[activeIndex];
  const isLast = activeIndex === TIMELINE.length - 1;

  return (
    <section
      id="history"
      ref={wrapperRef}
      className="relative w-full h-screen min-h-[700px] flex flex-col overflow-hidden bg-[#05050A]"
    >
      {/* ── Background Atmosphere ── */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-[20%] left-[10%] w-2 h-2 bg-white rounded-full blur-[2px]" />
        <div className="absolute top-[60%] left-[80%] w-1.5 h-1.5 bg-blue-400 rounded-full blur-[2px]" />
        <div className="absolute top-[30%] left-[60%] w-2.5 h-2.5 bg-amber-400 rounded-full blur-[3px]" />
      </div>

      {/* The Horizon Glow */}
      <div
        className="absolute bottom-0 inset-x-0 h-[40vh] pointer-events-none transition-colors duration-1000 ease-in-out"
        style={{
          background:
            "radial-gradient(ellipse at bottom, rgba(205, 176, 130, 0.15) 0%, rgba(5, 5, 10, 0) 70%)",
          filter: `hue-rotate(${activeIndex * 10}deg)`,
        }}
      />

      {/* ── Header ── */}
      <div className="absolute top-24 left-6 md:left-[10%] z-20 text-left pointer-events-none">
        <h2 className="font-custom text-3xl md:text-6xl font-black uppercase tracking-widest drop-shadow-2xl text-[#ffdea4]">
          Timeline
        </h2>
        <p className="text-amber-400/60 font-custom uppercase tracking-[0.3em] text-xs md:text-sm mt-2">
          The Evolution of Prediction
        </p>
      </div>

      {/* ── Center Stage (The Card Display) ── */}
      <div className="absolute top-[35%] md:top-[38%] left-6 md:left-[10%] z-20 w-full max-w-[85%] md:max-w-lg xl:max-w-xl">
        <div ref={cardRef} className="w-full mb-8">
          {isLast ? (
            <FinalCard node={activeNode} quote={STOIC_QUOTE} />
          ) : (
            <TimelineCard node={activeNode} />
          )}
        </div>
        
        {/* Navigation Controls */}
        <div className="flex items-center gap-6 z-20">
          <button
            onClick={handlePrev}
            disabled={activeIndex === 0}
            className="p-3 rounded-full border border-white/10 bg-white/5 text-white/50 hover:text-amber-400 hover:border-amber-400/50 hover:bg-amber-400/10 transition-all disabled:opacity-20 disabled:hover:border-white/10 disabled:hover:text-white/50 disabled:hover:bg-white/5 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={handleNext}
            disabled={activeIndex === TIMELINE.length - 1}
            className="p-3 rounded-full border border-white/10 bg-white/5 text-white/50 hover:text-amber-400 hover:border-amber-400/50 hover:bg-amber-400/10 transition-all disabled:opacity-20 disabled:hover:border-white/10 disabled:hover:text-white/50 disabled:hover:bg-white/5 disabled:cursor-not-allowed"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* ── The Cosmic Arc Navigation ── */}
      <div className="absolute top-0 right-0 md:right-8 h-full w-24 md:w-32 z-20 pointer-events-none overflow-visible">
        {/* SVG Arc Path Vertical */}
        <svg
          className="absolute inset-y-0 right-0 w-full h-[120%] -translate-y-[10%]"
          viewBox="0 0 150 1000"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="arcGlow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(205, 176, 130, 0.2)" />
              <stop offset="50%" stopColor="rgba(205, 176, 130, 0.6)" />
              <stop offset="100%" stopColor="rgba(205, 176, 130, 0.2)" />
            </linearGradient>
          </defs>
          <path
            d="M 150 0 Q -50 500 150 1000"
            fill="none"
            stroke="url(#arcGlow)"
            strokeWidth="3"
          />
        </svg>

        {/* The Animated Tracking Glow */}
        <div
          ref={glowRef}
          className="absolute w-24 h-24 pointer-events-none -translate-x-1/2 -translate-y-1/2"
          style={{
            background:
              "radial-gradient(circle, rgba(245,158,11,0.45) 0%, transparent 60%)",
            mixBlendMode: "screen",
          }}
        />

        {/* The Clickable Waypoints */}
        <div className="absolute inset-0 w-full h-full pointer-events-auto mt-2">
          {TIMELINE.map((node, i) => {
            const isActive = i === activeIndex;
            const isPast = i < activeIndex;

            // Mathematical positioning for the vertical curve
            const yPos = 10 + i * (80 / (TIMELINE.length - 1));
            const xPos = X_OFFSETS[i];

            return (
              <button
                key={node.id}
                onClick={() => handleDotClick(i)}
                className="group absolute flex items-center focus:outline-none -translate-y-1/2 -translate-x-1/2"
                style={{ top: `${yPos}%`, left: `${xPos}%` }}
              >
                {/* Year Label */}
                <span
                  className={`absolute right-6 font-custom text-xs tracking-widest transition-all duration-300 transform whitespace-nowrap ${
                    isActive
                      ? "text-amber-400 font-bold scale-[1.35] -translate-x-2"
                      : "text-white/40 group-hover:text-white/80 scale-100"
                  }`}
                >
                  {node.year}
                </span>

                {/* Interaction Dot */}
                <div
                  className={`w-3 h-3 rounded-full transition-all duration-300 border-2 ${
                    isActive
                      ? "bg-amber-400 border-amber-400 shadow-[0_0_15px_#fbbf24] scale-125"
                      : isPast
                        ? "bg-amber-400/40 border-amber-400/40"
                        : "bg-[#05050A] border-white/20 group-hover:border-white/60"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Sub-components (Unchanged from original design) ─────────────────────────

function TimelineCard({ node }: { node: TimelineNode }) {
  return (
    <div className="p-8 shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-white/10 flex items-center justify-center text-2xl shadow-inner">
            {node.icon}
          </div>
          <div>
            <h3 className="font-custom text-xl font-bold text-white tracking-wide">
              {node.title}
            </h3>
            <p className="text-white/40 text-sm">{node.era}</p>
          </div>
        </div>
        <span className="font-custom text-xs text-amber-400/80 tracking-widest px-3 py-1.5 bg-amber-400/10 rounded-md">
          {node.year}
        </span>
      </div>
      <p className="text-white/60 text-base leading-relaxed font-sans">
        {node.body}
      </p>
    </div>
  );
}

function FinalCard({
  node,
  quote,
}: {
  node: TimelineNode;
  quote: { text: string; author: string };
}) {
  return (
    <div className="p-8 shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400/20 to-transparent border border-amber-400/40 flex items-center justify-center text-2xl shadow-[0_0_15px_rgba(245,158,11,0.2)]">
            {node.icon}
          </div>
          <div>
            <h3 className="font-custom text-xl font-black text-sand-gradient tracking-wide">
              {node.title}
            </h3>
            <p className="text-amber-400/50 text-sm">{node.era}</p>
          </div>
        </div>
        <span className="font-custom text-xs font-bold text-[#05050A] tracking-widest px-3 py-1.5 bg-amber-400 rounded-sm">
          {node.year}
        </span>
      </div>
      <p className="text-white/80 text-base leading-relaxed font-sans mb-6">
        {node.body}
      </p>

      <div className="h-px bg-gradient-to-r from-transparent via-amber-400/30 to-transparent mb-6" />

      <blockquote className="relative pl-6 border-l-2 border-amber-400/30">
        <p className="font-custom text-sm md:text-base text-white/70 leading-relaxed italic">
          "{quote.text}"
        </p>
        <footer className="mt-3 text-xs text-amber-400/60 uppercase tracking-widest font-custom">
          — {quote.author}
        </footer>
      </blockquote>
    </div>
  );
}

"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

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

// Y offsets mapped to perfectly match the arc of the SVG
const Y_OFFSETS = [100, 60, 45, 60, 100];

// ─── Component ──────────────────────────────────────────────────────────────

export default function History() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const { contextSafe } = useGSAP();

  // ── GSAP Animations ──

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

    // Exact mathematical X position (10% padding on edges, evenly spaced)
    const xPos = 10 + activeIndex * (80 / (TIMELINE.length - 1));
    const yPos = Y_OFFSETS[activeIndex];

    gsap.to(glowRef.current, {
      left: `${xPos}%`,
      top: `${yPos}px`,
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
      <div className="pt-24 pb-8 z-20 text-center pointer-events-none">
        <h2 className="font-custom text-3xl md:text-5xl font-black text-white uppercase tracking-widest drop-shadow-2xl">
          Journey Ahead
        </h2>
        <p className="text-amber-400/60 font-custom uppercase tracking-[0.3em] text-xs mt-2">
          The Evolution of Prediction
        </p>
      </div>

      {/* ── Center Stage (The Card Display) ── */}
      <div className="flex-1 flex items-center justify-center px-4 md:px-0 z-20 relative w-full max-w-4xl mx-auto">
        <button
          onClick={handlePrev}
          disabled={activeIndex === 0}
          className="hidden md:flex absolute left-0 p-3 rounded-full border border-white/10 bg-white/5 text-white/50 hover:text-amber-400 hover:border-amber-400/50 hover:bg-amber-400/10 transition-all disabled:opacity-20 disabled:hover:border-white/10 disabled:hover:text-white/50 disabled:hover:bg-white/5 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={24} />
        </button>

        <div ref={cardRef} className="w-full max-w-lg">
          {isLast ? (
            <FinalCard node={activeNode} quote={STOIC_QUOTE} />
          ) : (
            <TimelineCard node={activeNode} />
          )}
        </div>

        <button
          onClick={handleNext}
          disabled={activeIndex === TIMELINE.length - 1}
          className="hidden md:flex absolute right-0 p-3 rounded-full border border-white/10 bg-white/5 text-white/50 hover:text-amber-400 hover:border-amber-400/50 hover:bg-amber-400/10 transition-all disabled:opacity-20 disabled:hover:border-white/10 disabled:hover:text-white/50 disabled:hover:bg-white/5 disabled:cursor-not-allowed"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* ── Mobile Navigation Controls ── */}
      <div className="md:hidden flex justify-center gap-6 z-20 mb-8">
        <button
          onClick={handlePrev}
          disabled={activeIndex === 0}
          className="p-3 rounded-full border border-white/10 bg-white/5 text-white/50 active:bg-amber-400/20 disabled:opacity-20"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={handleNext}
          disabled={activeIndex === TIMELINE.length - 1}
          className="p-3 rounded-full border border-white/10 bg-white/5 text-white/50 active:bg-amber-400/20 disabled:opacity-20"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* ── The Cosmic Arc Navigation ── */}
      <div className="relative h-40 w-full max-w-5xl mx-auto z-20 mt-auto overflow-hidden">
        {/* SVG Arc Path */}
        <svg
          className="absolute bottom-0 w-full h-[150%]"
          viewBox="0 0 1000 150"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="arcGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(205, 176, 130, 0.2)" />
              <stop offset="50%" stopColor="rgba(205, 176, 130, 0.6)" />
              <stop offset="100%" stopColor="rgba(205, 176, 130, 0.2)" />
            </linearGradient>
          </defs>
          <path
            d="M 0 150 Q 500 0 1000 150"
            fill="none"
            stroke="url(#arcGlow)"
            strokeWidth="2"
          />
        </svg>

        {/* The Animated Tracking Glow */}
        {/* Adjusted centering mt-1.5 matches the 6px offset to the center of the 12px dot */}
        <div
          ref={glowRef}
          className="absolute w-24 h-24 pointer-events-none -translate-x-1/2 -translate-y-1/2 mt-1.5"
          style={{
            background:
              "radial-gradient(circle, rgba(245,158,11,0.45) 0%, transparent 60%)",
            mixBlendMode: "screen",
          }}
        />

        {/* The Clickable Waypoints */}
        <div className="absolute inset-0 w-full h-full">
          {TIMELINE.map((node, i) => {
            const isActive = i === activeIndex;
            const isPast = i < activeIndex;

            // Exact identical mathematical positioning for the buttons
            const xPos = 10 + i * (80 / (TIMELINE.length - 1));
            const yPos = Y_OFFSETS[i];

            return (
              <button
                key={node.id}
                onClick={() => handleDotClick(i)}
                className="group absolute flex flex-col items-center focus:outline-none -translate-x-1/2"
                style={{ left: `${xPos}%`, top: `${yPos}px` }}
              >
                {/* Year Label */}
                <span
                  className={`absolute -top-8 font-custom text-xs tracking-widest transition-colors duration-300 ${
                    isActive
                      ? "text-amber-400 font-bold"
                      : "text-white/40 group-hover:text-white/80"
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

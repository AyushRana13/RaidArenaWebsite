"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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
    title: "Formalized Contracts",
    body: "The Dutch East India Company introduced formalized prediction contracts on cargo and trade routes. Lloyd's of London turned risk into a tradable market.",
    icon: "⚓",
  },
  {
    id: "intrade-iowa",
    year: "1993",
    era: "Intrade & Iowa EMK",
    title: "Prediction Markets Born",
    body: "The Iowa Electronic Markets and later Intrade formalized prediction markets for political events, proving that crowds held predictive power beyond any single expert.",
    icon: "🏆",
  },
  {
    id: "augur-crypto",
    year: "2015",
    era: "Augur & Polymarket",
    title: "On-Chain Predictions",
    body: "Augur brought decentralized prediction markets to Ethereum. Polymarket refined the UX. But trust, speed, and cost remained unsolved — until Solana.",
    icon: "₿",
  },
  {
    id: "raid-arena",
    year: "2024",
    era: "Raid Arena",
    title: "Honor Enters the Chain",
    body: "Raid Arena merges the gladiatorial spirit of ancient Rome with the immutable ledger of Solana. Compete. Predict. Conquer. The arena never closes.",
    icon: "⚔️",
    // This is the final node — styled distinctly
  },
];

const STOIC_QUOTE = {
  text: "The impediment to action advances action. What stands in the way becomes the way.",
  author: "Marcus Aurelius",
};

// ─── Component ──────────────────────────────────────────────────────────────

export default function History() {
  const sectionRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<(HTMLDivElement | null)[]>([]);
  const svgLineRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const nodeCount = TIMELINE.length;

      // ── Desktop: Horizontal scrolljack ────────────────────────────────────
      mm.add("(min-width: 768px)", () => {
        const totalPanels = nodeCount;
        const scrollDistance = (totalPanels - 1) * 100; // vw units percentage

        // Pin the outer section and animate strip horizontally
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: `+=${totalPanels * 800}`,
            scrub: 1.2,
            pin: true,
            anticipatePin: 1,
          },
        });

        tl.to(stripRef.current, {
          xPercent: -scrollDistance,
          ease: "none",
        });

        // Draw SVG line along horizontal scroll
        if (svgLineRef.current) {
          const pathLength = svgLineRef.current.getTotalLength();
          gsap.set(svgLineRef.current, {
            strokeDasharray: pathLength,
            strokeDashoffset: pathLength,
          });

          tl.to(
            svgLineRef.current,
            { strokeDashoffset: 0, ease: "none" },
            0,
          );
        }

        return () => {
          ScrollTrigger.getAll().forEach((t) => t.kill());
        };
      });

      // ── Mobile: Vertical fade-up per node ─────────────────────────────────
      mm.add("(max-width: 767px)", () => {
        nodesRef.current.forEach((node) => {
          if (!node) return;
          gsap.fromTo(
            node,
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: node,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            },
          );
        });

        return () => {
          ScrollTrigger.getAll().forEach((t) => t.kill());
        };
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="history"
      className="relative w-full overflow-hidden bg-[#0d0c0a]"
      aria-label="History of Prediction Markets"
    >
      {/* ── Top border ── */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-400/20 to-transparent z-10" />

      {/* ─────────────────────────────────────────────────────────
          DESKTOP LAYOUT: full-width horizontal scroll strip
      ───────────────────────────────────────────────────────── */}
      <div className="hidden md:block h-screen w-full relative">
        {/* Section label — fixed while pinned */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 z-10 text-center pointer-events-none">
          <p className="font-display text-xs uppercase tracking-[0.4em] text-amber-400/60">
            The History of Prediction
          </p>
        </div>

        {/* ── Horizontal strip container ── */}
        <div
          ref={stripRef}
          className="flex flex-row h-full"
          style={{ width: `${TIMELINE.length * 100}vw` }}
        >
          {/* ── SVG curved connecting line (spans full strip width) ── */}
          <svg
            className="absolute top-1/2 left-0 -translate-y-1/2 pointer-events-none z-[1]"
            width={`${TIMELINE.length * 100}vw`}
            height="80"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              ref={svgLineRef}
              d={buildCurvePath(TIMELINE.length)}
              fill="none"
              stroke="#CDB082"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.5"
            />
          </svg>

          {/* ── Desktop Timeline panels ── */}
          {TIMELINE.map((node, i) => {
            const isLast = i === TIMELINE.length - 1;
            return (
              <div
                key={node.id}
                className="relative flex-shrink-0 w-screen h-full flex flex-col items-center justify-center px-16"
              >
                {/* Node dot on the line */}
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                  style={{ marginTop: isLast ? "-2px" : "-2px" }}
                >
                  <div className="w-4 h-4 rounded-full bg-amber-400 ring-4 ring-amber-400/20 shadow-[0_0_16px_rgba(245,158,11,0.5)]" />
                </div>

                {/* Card — alternates above/below the midline */}
                <div
                  className={[
                    "relative z-20 max-w-sm",
                    i % 2 === 0 ? "-mt-80" : "mt-80",
                  ].join(" ")}
                >
                  {isLast ? (
                    <FinalCard node={node} quote={STOIC_QUOTE} />
                  ) : (
                    <TimelineCard node={node} />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────
          MOBILE LAYOUT: vertical stacking, no scroll-jack
      ───────────────────────────────────────────────────────── */}
      <div className="md:hidden flex flex-col py-20 px-6 gap-0">
        <div className="text-center mb-16">
          <p className="font-display text-xs uppercase tracking-[0.4em] text-amber-400/60 mb-4">
            The History of Prediction
          </p>
          <h2 className="font-display text-3xl font-bold text-sand-gradient">
            Before the Arena
          </h2>
        </div>

        {/* Vertical line container */}
        <div className="relative">
          {/* Vertical spine line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-amber-400/40 via-amber-400/20 to-transparent" />

          {TIMELINE.map((node, i) => {
            const isLast = i === TIMELINE.length - 1;
            return (
              <div
                key={node.id}
                ref={(el) => {
                  nodesRef.current[i] = el;
                }}
                className="relative flex gap-6 pb-16 last:pb-0"
              >
                {/* Dot */}
                <div className="relative flex-shrink-0 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-neutral-900 border border-amber-400/50 flex items-center justify-center text-base z-10 shadow-[0_0_12px_rgba(245,158,11,0.3)]">
                    {node.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  {isLast ? (
                    <FinalCard node={node} quote={STOIC_QUOTE} />
                  ) : (
                    <TimelineCard node={node} />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function TimelineCard({ node }: { node: TimelineNode }) {
  return (
    <div className="group p-6 rounded-2xl bg-neutral-900/70 border border-white/[0.06] backdrop-blur-sm hover:border-amber-400/30 transition-colors duration-300">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl" aria-hidden="true">
          {node.icon}
        </span>
        <div>
          <p className="font-display text-amber-400 text-xs uppercase tracking-widest">
            {node.year}
          </p>
          <p className="text-white/40 text-xs mt-0.5">{node.era}</p>
        </div>
      </div>
      <h3 className="font-display text-xl font-bold text-white mb-3 leading-tight">
        {node.title}
      </h3>
      <p className="text-white/55 text-sm leading-relaxed font-sans">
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
    <div className="p-6 rounded-2xl border border-amber-400/30 bg-gradient-to-br from-[#CDB082]/10 via-neutral-900/90 to-neutral-950 shadow-[0_0_40px_rgba(205,176,130,0.12)]">
      {/* Node header */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl" aria-hidden="true">
          {node.icon}
        </span>
        <div>
          <p className="font-display text-amber-400 text-xs uppercase tracking-widest">
            {node.year}
          </p>
          <p className="text-amber-400/40 text-xs mt-0.5">{node.era}</p>
        </div>
      </div>
      <h3 className="font-display text-xl font-bold text-sand-gradient mb-3 leading-tight">
        {node.title}
      </h3>
      <p className="text-white/65 text-sm leading-relaxed font-sans mb-6">
        {node.body}
      </p>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-amber-400/30 to-transparent mb-6" />

      {/* Stoic quote */}
      <blockquote className="relative">
        {/* Decorative quotation mark */}
        <span
          className="absolute -top-2 -left-1 font-display text-5xl leading-none text-amber-400/20 select-none"
          aria-hidden="true"
        >
          &ldquo;
        </span>
        <p className="font-display text-sm md:text-base text-white/80 leading-relaxed pl-6 italic">
          {quote.text}
        </p>
        <footer className="mt-3 pl-6">
          <p className="font-display text-xs text-amber-400/70 uppercase tracking-widest">
            — {quote.author}
          </p>
        </footer>
      </blockquote>
    </div>
  );
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Builds a smooth cubic bezier SVG path that curves gently across the full
 * horizontal strip, connecting all node dots. The path uses viewport units
 * so it scales with the window.
 */
function buildCurvePath(count: number): string {
  // Each panel is 100vw. We just build a path in a coordinate system where
  // width = count * 100 and height = 80 (the SVG viewBox height).
  const totalW = count * 100; // in vw/percentage units
  const mid = 40; // vertical center of the 80px-tall SVG

  // Simple approach: cubic bezier from left to right with gentle amplitude
  const points: string[] = [];
  for (let i = 0; i <= count; i++) {
    const x = (i / count) * 100; // percentage of total width
    // Sine wave for gentle curve
    const y = mid + Math.sin((i / (count - 1)) * Math.PI) * 12;
    points.push(`${x}%,${y}`);
  }

  // Build as smooth polyline via bezier control points
  let d = `M 0%,${mid}`;
  for (let i = 0; i < count; i++) {
    const x1 = ((i + 0.35) / count) * 100;
    const x2 = ((i + 0.65) / count) * 100;
    const xEnd = ((i + 1) / count) * 100;
    const y1 = mid + Math.sin((i / (count - 1)) * Math.PI) * 12;
    const y2 = mid + Math.sin(((i + 1) / (count - 1)) * Math.PI) * 12;
    d += ` C ${x1}%,${y1} ${x2}%,${y2} ${xEnd}%,${y2}`;
  }

  return d;
}

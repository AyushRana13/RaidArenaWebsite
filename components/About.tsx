"use client";

import { useRef, useState, useCallback } from "react";
import {
  motion,
  useAnimation,
  useInView,
  type Variants,
} from "framer-motion";
import { useEffect } from "react";

// ─── Text content ───────────────────────────────────────────────────────────

const PARAGRAPH =
  "Raid Arena is the first honor-based Competition prediction market built on Solana — where gladiators from across the world gather to stake their conviction, their skill, and their Honor on the outcome of real events. It is not enough to be right. You must be bold enough to put it in the arena.";

// Keywords that receive a glowing amber gradient treatment
const HIGHLIGHTED: Record<string, true> = {
  Competition: true,
  prediction: true,
  Solana: true,
  gladiators: true,
  Honor: true,
  bold: true,
  arena: true,
};

// ─── Variants ───────────────────────────────────────────────────────────────

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
    },
  },
};

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

// ─── Component ──────────────────────────────────────────────────────────────

export default function About() {
  const controls = useAnimation();
  const containerRef = useRef<HTMLDivElement>(null);
  const [completed, setCompleted] = useState(false);

  // Detect mobile (≤767px) to use 0px margin on viewport
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Scroll-based trigger via useInView
  const inViewRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(inViewRef, {
    once: true,
    margin: isMobile ? "0px" : "-50px",
  });

  useEffect(() => {
    if (isInView && !completed) {
      controls.start("visible");
    }
  }, [isInView, controls, completed]);

  // Mobile tap fallback — instantly complete animation
  const handleTap = useCallback(() => {
    if (!completed) {
      controls.start("visible");
      setCompleted(true);
    }
  }, [controls, completed]);

  // Split paragraph into words
  const words = PARAGRAPH.split(" ");

  return (
    <section
      id="about"
      className="relative w-full py-32 md:py-48 px-6 bg-neutral-950 overflow-hidden"
    >
      {/* ── Decorative background orb ── */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none opacity-[0.07]"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle, #CDB082 0%, transparent 70%)",
        }}
      />

      {/* ── Thin top border line ── */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-400/30 to-transparent" />

      <div className="relative max-w-4xl mx-auto">
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-xs uppercase tracking-[0.4em] text-amber-400/70 mb-8 text-center"
        >
          About the Arena
        </motion.p>

        {/* Decorative title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-3xl md:text-5xl font-bold text-center mb-16 leading-tight"
        >
          <span className="text-sand-gradient">What is</span>{" "}
          <span className="text-white">Raid Arena?</span>
        </motion.h2>

        {/* ── Teleprompter paragraph ── */}
        <div
          ref={inViewRef}
          onClick={handleTap}
          className="cursor-pointer md:cursor-default"
          aria-label="Click to reveal text on mobile"
          role="presentation"
        >
          <motion.p
            ref={containerRef}
            variants={containerVariants}
            initial="hidden"
            animate={controls}
            className="text-xl md:text-2xl lg:text-3xl leading-relaxed md:leading-relaxed text-center font-sans font-light"
            style={{ wordSpacing: "0.1em" }}
          >
            {words.map((word, i) => {
              const isHighlighted = HIGHLIGHTED[word.replace(/[.,!?]/g, "")];
              return (
                <motion.span
                  key={`${word}-${i}`}
                  variants={wordVariants}
                  className={[
                    "inline-block mr-[0.3em]",
                    isHighlighted
                      ? "text-sand-gradient font-semibold text-ember-glow"
                      : "text-white/70",
                  ].join(" ")}
                >
                  {word}
                </motion.span>
              );
            })}
          </motion.p>
        </div>

        {/* Mobile tap hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: isInView ? 0 : 1 }}
          className="mt-8 text-center text-white/25 text-xs tracking-widest uppercase font-display md:hidden"
          aria-hidden="true"
        >
          Tap to reveal
        </motion.p>

        {/* ── Bottom ornamental divider ── */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="mt-20 flex items-center gap-4 justify-center origin-center"
        >
          <div className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-amber-400/40" />
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M10 2L12.5 7.5L18 8.5L14 12.5L15 18L10 15.5L5 18L6 12.5L2 8.5L7.5 7.5L10 2Z"
              stroke="#CDB082"
              strokeWidth="1"
              fill="rgba(205,176,130,0.15)"
            />
          </svg>
          <div className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-amber-400/40" />
        </motion.div>
      </div>
    </section>
  );
}

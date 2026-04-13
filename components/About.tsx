"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const PARAGRAPHS = [
  "Raid Arena - is a Competition Market for Solana Communities.",
  "A novel concept combining predictions with social collaboration. Whale Games, but for retail degens. Our Competition Market is a toy for token communities allowing them to gamify their raids.",
  "Raid Arena is a place where even a shrimp can play whale games. Get ready to unleash your content's potential, play to win and collaborate with your fellow degens!",
];

export default function About() {
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useGSAP(
    () => {
      if (!mounted) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          pin: pinRef.current, // FIX: Pin internal wrapper to avoid DOM error
          start: "top top",
          end: "+=2500",
          scrub: 0.5,
          anticipatePin: 1,
        },
      });

      tl.to(".p1-word", { opacity: 1, stagger: 0.1, color: "#ffffff" })
        .to(".p1-word", { opacity: 0.25, stagger: 0.1 }, "+=0.2")
        .to(".p2-word", { opacity: 1, stagger: 0.05, color: "#ffffff" })
        .to(".p2-word", { opacity: 0.25, stagger: 0.05 }, "+=0.2")
        .to(".p3-word", { opacity: 1, stagger: 0.05, color: "#ffffff" });
    },
    { scope: rootRef, dependencies: [mounted] },
  );

  const renderWords = (text: string, pClass: string) => {
    return text.split(" ").map((word, i) => (
      <span
        key={`${pClass}-${i}`}
        className={`${pClass} inline-block mr-[0.25em] opacity-20 transition-colors`}
      >
        {word}
      </span>
    ));
  };

  if (!mounted) return <section className="h-screen bg-[#918673]" />;

  return (
    <section
      ref={rootRef}
      className="relative w-full h-screen overflow-visible"
    >
      <div
        ref={pinRef}
        className="w-full h-screen bg-[#918673] flex flex-col items-center justify-center px-6"
      >
        <div className="max-w-4xl mx-auto flex flex-col gap-12">
          <p className="text-2xl md:text-5xl font-display font-bold text-center leading-tight">
            {renderWords(PARAGRAPHS[0], "p1-word")}
          </p>
          <p className="text-lg md:text-2xl text-center leading-relaxed font-light">
            {renderWords(PARAGRAPHS[1], "p2-word")}
          </p>
          <p className="text-xl md:text-3xl text-center leading-relaxed font-medium">
            {renderWords(PARAGRAPHS[2], "p3-word")}
          </p>
        </div>
      </div>
    </section>
  );
}

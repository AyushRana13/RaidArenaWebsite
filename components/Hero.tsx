"use client";

import Image from "next/image";
import { useRef, useEffect, useState } from "react";

export default function Hero() {
  const imgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  // ── 1. Scroll Unmount Logic ──
  useEffect(() => {
    const handleScroll = () => {
      // If the user scrolls past 100vh + a 50px buffer, hide the component
      if (window.scrollY > window.innerHeight + 50) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };

    // Passive listener for highly optimized scrolling
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Check immediately on mount in case the user refreshes midway down the page
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ── 2. Parallax Mouse Logic ──
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      // Normalize coordinates (-1 to 1)
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;

      if (imgRef.current) {
        // Subtly push the mascot opposite the mouse
        imgRef.current.style.transform = `translate3d(${x * -15}px, ${y * -15}px, 0)`;
      }
      if (textRef.current) {
        // Aggressively float the text towards the mouse
        textRef.current.style.transform = `translateX(-50%) translate3d(${x * 25}px, ${y * 25}px, 0)`;
      }
    };

    const handleMouseLeave = () => {
      if (imgRef.current) {
        imgRef.current.style.transform = `translate3d(0, 0, 0)`;
      }
      if (textRef.current) {
        textRef.current.style.transform = `translateX(-50%) translate3d(0, 0, 0)`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.body.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []); // Will safely re-run if the component remounts

  // ── 3. The Unmount ──
  // If the Colosseum has covered the screen, destroy the DOM nodes to save memory.
  if (!isVisible) return null;

  return (
    <section className="fixed pt-0 md:pt-36 inset-0 w-full h-screen bg-black z-0 overflow-hidden flex flex-col justify-center md:justify-start items-center">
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
      <div className="relative w-full md:w-auto h-[70vh] md:h-[85vh] mt-[10vh] md:mt-[5vh] flex justify-center items-end">
        {/* Mascot Wrapper */}
        <div
          ref={imgRef}
          className="relative h-full aspect-[4/5] md:aspect-square flex justify-center transition-transform duration-100 ease-out"
          style={{
            filter:
              "drop-shadow(0 0 1px #d38c11ff) drop-shadow(0 0 5px rgba(255,255,255,0.25))",
          }}
        >
          <Image
            src="/mascot.webp"
            alt="Raid Arena Lion"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="scale-[0.85] md:scale-[1.6]  md:translate-y-[20%] object-contain object-top select-none pointer-events-none"
            priority
          />

          {/* ── THE LOCKED TEXT ── */}
          <div
            ref={textRef}
            className="absolute top-[30%] md:top-[35%] left-1/2 w-full flex flex-col items-center text-center pointer-events-none z-10 transition-transform duration-100 ease-out"
            style={{ transform: "translateX(-50%)" }}
          >
            {/* Slight dark cinematic backing behind the text to separate it from the mascot */}
            <div
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.55)_0%,transparent_60%)] z-0"
              style={{ transform: "scale(1.9)" }}
            />

            <h1 className="animate-hero-text flex flex-col gap-2 font-custom items-center pointer-events-auto relative z-10 cursor-default">
              <span className="font-custom hero-primary-text whitespace-nowrap text-[clamp(1.4rem,6.8vw,5.2rem)] font-black uppercase tracking-tight leading-[0.9] mt-2 inline-block">
                Competition Markets
              </span>
              <span className="font-custom hero-secondary-text text-[clamp(1.5rem,6vw,3.5rem)] font-black uppercase tracking-wide leading-[1.1] inline-block">
                On Solana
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

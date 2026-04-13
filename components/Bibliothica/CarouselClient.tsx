"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { urlForImage } from "@/sanity/lib/image";

export interface SanityBlogPost {
  _id: string;
  title: string;
  scrollLabel: string;
  gist: string;
  tags: string[];
  mainImage: Record<string, unknown>;
}

// ------------- CARD COMPONENT -------------
const BibliothicaCard = ({ post }: { post: SanityBlogPost }) => {
  return (
    <div className="relative w-[280px] h-[380px] md:w-[320px] md:h-[440px] rounded-[32px] overflow-hidden shadow-2xl bg-neutral-900 border border-white/5">
      {post.mainImage ? (
        <Image
          src={urlForImage(post.mainImage).url()}
          alt={(post.mainImage.alt as string) || post.title}
          fill
          sizes="320px"
          className="object-cover"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-white/50 font-custom text-xs">
          No Image
        </div>
      )}

      {/* Dark gradient overlay matching the screenshot style */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

      {/* Content panel purely at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col justify-end pointer-events-none">
        <h3
          className="text-[1.1rem] md:text-[1.25rem] font-medium text-white/90 leading-snug drop-shadow-lg text-center"
          style={{ fontFamily: "Cinzel, serif" }}
        >
          {post.title}
        </h3>
      </div>
    </div>
  );
};

export const CarouselClient = ({ posts }: { posts: SanityBlogPost[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const n = posts.length;

  useEffect(() => {
    if (typeof window === "undefined" || isHovered || n <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % n);
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovered, n]);

  if (n === 0) {
    return (
      <div className="py-20 text-center text-[#8B6914] font-custom">
        <p>No scrolls found in the Sanity Studio.</p>
        <Link href="/studio" className="underline mt-4 block outline-none">
          Publish a post in Sanity Studio!
        </Link>
      </div>
    );
  }

  const getTransform = (index: number) => {
    let diff = index - currentIndex;
    if (diff > n / 2) diff -= n;
    if (diff < -n / 2) diff += n;

    if (Math.abs(diff) > 2) {
      return {
        transform: `translateX(0px) translateZ(-500px) scale(0)`,
        opacity: 0,
        zIndex: 0,
        filter: "brightness(0)",
        pointerEvents: "none" as const,
      };
    }

    const direction = Math.sign(diff);
    const absDiff = Math.abs(diff);

    // Tight overlap mimicking the Dribbble video exactly
    const translateX = direction * (absDiff * 220); // Push closer horizontally
    const translateZ = absDiff === 0 ? 0 : absDiff === 1 ? -200 : -400; // Push deeper back
    const rotateY = -direction * (absDiff === 0 ? 0 : 55); // Steep 55 degree turn
    const scale = absDiff === 0 ? 1 : absDiff === 1 ? 0.8 : 0.65; // High depth scaling

    return {
      transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
      opacity: 1, // Keep high opacity exactly as seen in reference
      zIndex: 10 - absDiff,
      filter: `brightness(${absDiff === 0 ? 1 : absDiff === 1 ? 0.6 : 0.3})`,
      pointerEvents: "auto" as const,
    };
  };

  return (
    <div className="flex flex-col items-center w-full">
      {/* Header */}
      <div className="flex flex-col items-center gap-4 py-8">
        <div className="flex items-center gap-6 md:gap-8 justify-center w-full">
          <div
            className="hidden sm:flex flex-1 max-w-[120px] h-[2px]"
            style={{
              background: `repeating-linear-gradient(90deg, #8B6914 0px, #8B6914 3px, transparent 3px, transparent 6px)`,
            }}
          />
          <h1
            className="text-2xl md:text-4xl text-center text-[#8B6914] font-semibold"
            style={{ fontFamily: "Cinzel, serif", letterSpacing: "0.28em" }}
          >
            BIBLIOTHICA
          </h1>
          <div
            className="hidden sm:flex flex-1 max-w-[120px] h-[2px]"
            style={{
              background: `repeating-linear-gradient(90deg, #8B6914 0px, #8B6914 3px, transparent 3px, transparent 6px)`,
            }}
          />
        </div>
        <p
          className="text-[10px] text-center text-[#8B6914]/70"
          style={{ fontFamily: "Cinzel, serif", letterSpacing: "0.3em" }}
        >
          Scrolls of the Digital Agora
        </p>
        <div
          className="text-center text-[#8B6914] text-sm"
          style={{ fontFamily: "Cinzel, serif", letterSpacing: "0.2em" }}
        >
          ▲ - ▼ - ▲
        </div>
      </div>

      {/* Desktop 3D Carousel (Swipeable via Framer Motion) */}
      <div
        className="hidden md:block perspective w-full py-8 overflow-hidden touch-none"
        style={{ perspective: "800px" }}
      >
        <motion.div
          className="relative w-full mx-auto"
          style={{ height: "520px", transformStyle: "preserve-3d" }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.05}
          onDragEnd={(e, { offset, velocity }) => {
            const swipeThreshold = 50;
            if (offset.x < -swipeThreshold || velocity.x < -200) {
              setCurrentIndex((prev) => (prev + 1) % n);
            } else if (offset.x > swipeThreshold || velocity.x > 200) {
              setCurrentIndex((prev) => (prev - 1 + n) % n);
            }
          }}
        >
          {posts.map((post, index) => {
            const transformProps = getTransform(index);
            return (
              <div
                key={post._id}
                onPointerDown={(e) => {
                  // If it's a side card, intercept the drag and navigate to it immediately.
                  if (index !== currentIndex && transformProps.opacity > 0) {
                    setCurrentIndex(index);
                  }
                }}
                className={`absolute flex justify-center items-center transition-all duration-[600ms] ease-[cubic-bezier(0.25,1,0.5,1)] rounded-[32px] drop-shadow-2xl ${index !== currentIndex ? "cursor-pointer" : "cursor-grab active:cursor-grabbing"}`}
                style={{
                  left: "50%",
                  top: "50%",
                  transform: `translateX(-50%) translateY(-50%) ${transformProps.transform}`,
                  opacity: transformProps.opacity,
                  zIndex: transformProps.zIndex,
                  filter: transformProps.filter,
                  pointerEvents: transformProps.pointerEvents,
                }}
              >
                <BibliothicaCard post={post} />
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Mobile Horizontal Scroll */}
      <div
        className="md:hidden w-full py-6 px-4 overflow-x-auto"
        style={{ scrollSnapType: "x mandatory", scrollBehavior: "smooth" }}
      >
        <div className="flex gap-4 sm:gap-6 pb-2">
          {posts.map((post) => (
            <div
              key={post._id}
              style={{ scrollSnapAlign: "center", flex: "0 0 85vw" }}
            >
              <div className="flex justify-center items-center">
                <BibliothicaCard post={post} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center gap-4 py-6">
        <Link
          href="/studio"
          className="text-xs text-[#8B6914]/50 hover:text-[#8B6914] transition-colors font-custom underline tracking-widest"
        >
          Manage Blogs in Admin Panel
        </Link>
      </div>
    </div>
  );
};

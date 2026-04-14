"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { urlForImage } from "@/sanity/lib/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { ParchmentScroll } from "@/components/ui/ParchmentScroll";

const ScrollbarStyles = () => (
  <style jsx global>{`
    .custom-scrollbar::-webkit-scrollbar {
      width: 10px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
      background: rgba(255, 255, 255, 0.05);
      border-radius: 20px;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: #8B6914;
      border: 2px solid #1a1a1a;
      border-radius: 20px;
    }
    .custom-scrollbar::-webkit-scrollbar-button {
      display: none;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background: #D4AF37;
    }
    .custom-scrollbar {
      scrollbar-width: auto;
      scrollbar-color: #8B6914 rgba(255, 255, 255, 0.05);
    }
  `}</style>
);

export interface SanityBlogPost {
  _id: string;
  title: string;
  scrollLabel: string;
  gist: string;
  tags: string[];
  mainImage: Record<string, unknown>;
  publishedAt: string;
}

export const CarouselClient = ({ posts }: { posts: SanityBlogPost[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [hasMounted, setHasMounted] = useState(false);

  const n = posts.length;

  useEffect(() => {
    setHasMounted(true);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (expandedId) {
        if (e.key === "Escape") setExpandedId(null);
        return;
      }
      if (e.key === "ArrowRight") {
        setCurrentIndex((prev) => (prev + 1) % n);
      }
      if (e.key === "ArrowLeft") {
        setCurrentIndex((prev) => (prev - 1 + n) % n);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [expandedId, n]);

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

  const navigatePrev = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + n) % n);
  };

  const navigateNext = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % n);
  };

  // Prevent SSR hydration mismatch on dates/layout
  if (!hasMounted) return <div className="h-[600px] w-full" />;

  const activePost = posts.find((p) => p._id === expandedId);

  return (
    <div className="flex flex-col items-center w-full relative">
      <ScrollbarStyles />
      {/* Header */}
      <div className="flex flex-col items-center gap-4 py-8 pointer-events-none">
        <div className="flex items-center gap-6 md:gap-8 justify-center w-full">
          <div
            className="hidden sm:flex flex-1 max-w-[120px] h-[1px] bg-[#8B6914]/40"
            suppressHydrationWarning
          />
          <h1
            className="text-2xl md:text-4xl text-center text-[#8B6914] font-semibold"
            style={{ fontFamily: "Cinzel, serif", letterSpacing: "0.28em" }}
          >
            BIBLIOTHECA
          </h1>
          <div
            className="hidden sm:flex flex-1 max-w-[120px] h-[1px] bg-[#8B6914]/40"
            suppressHydrationWarning
          />
        </div>
      </div>

      {/* Main Container - fully responsive touch/drag area */}
      <div
        className="relative w-full flex justify-center items-center py-4 md:py-8 overflow-hidden touch-none h-[65vh] sm:h-[60vh] md:h-[550px]"
        style={{ perspective: "1000px" }}
      >
        {/* Navigation Arrows */}
        <button
          className="absolute left-2 sm:left-4 md:left-12 top-1/2 -translate-y-1/2 z-50 w-10 h-10 md:w-16 md:h-16 bg-black/40 border border-white/10 hover:bg-[#8B6914]/80 text-white rounded-full flex items-center justify-center transition-all backdrop-blur-md"
          onClick={navigatePrev}
          aria-label="Previous Scroll"
        >
          <ChevronLeft className="w-5 h-5 md:w-8 md:h-8" />
        </button>

        <button
          className="absolute right-2 sm:right-4 md:right-12 top-1/2 -translate-y-1/2 z-50 w-10 h-10 md:w-16 md:h-16 bg-black/40 border border-white/10 hover:bg-[#8B6914]/80 text-white rounded-full flex items-center justify-center transition-all backdrop-blur-md"
          onClick={navigateNext}
          aria-label="Next Scroll"
        >
          <ChevronRight className="w-5 h-5 md:w-8 md:h-8" />
        </button>

        <motion.div
          className="relative w-full h-full flex items-center justify-center"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.1}
          onDragEnd={(e, { offset, velocity }) => {
            const swipeThreshold = 50;
            if (offset.x < -swipeThreshold || velocity.x < -200) {
              navigateNext();
            } else if (offset.x > swipeThreshold || velocity.x > 200) {
              navigatePrev();
            }
          }}
        >
          {posts.map((post, index) => {
            let diff = index - currentIndex;
            if (diff > n / 2) diff -= n;
            if (diff < -n / 2) diff += n;

            const isCenter = Math.abs(diff) === 0;

            // Compute dynamic placement
            // On mobile, items are spaced 85vw apart. On desktop, max 360px apart.
            return (
              <motion.div
                key={post._id}
                layoutId={`card-container-${post._id}`}
                className={`absolute outline-none cursor-pointer shadow-xl`}
                animate={{
                  x: `${Math.sign(diff) * (Math.abs(diff) === 1 ? 95 : Math.abs(diff) === 2 ? 165 : 0)}%`,
                  rotateY: `${diff * -15}deg`,
                  scale: 1 - Math.abs(diff) * 0.15,
                  opacity: Math.abs(diff) > 2 ? 0 : 1 - Math.abs(diff) * 0.3,
                  zIndex: 10 - Math.abs(diff),
                }}
                style={{
                  width: "min(320px, 80vw)",
                  height: "min(460px, 60vh)",
                  pointerEvents: Math.abs(diff) > 2 ? "none" : "auto",
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                }}
                onClick={() => {
                  if (Math.abs(diff) > 0) {
                    setCurrentIndex(index);
                  } else {
                    setExpandedId(post._id);
                  }
                }}
              >
                <ParchmentScroll className="w-full h-full" contentClassName="flex flex-col justify-start items-center">
                  {/* ── CARD CONTENT (Collapsed Scroll) ── */}
                  {/* Top: Image Container */}
                  <div className="relative w-full h-[48%] p-5 sm:p-6 pb-2 z-10 pointer-events-none">
                    <div className="relative w-full h-full rounded-xl overflow-hidden shadow-[inset_0_0_10px_rgba(0,0,0,0.5)] border-4 border-[#E69E22]/30">
                      {post.mainImage ? (
                        <Image
                          src={urlForImage(post.mainImage).url()}
                          alt={(post.mainImage.alt as string) || post.title}
                          fill
                          sizes="320px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#FFDEA4]/20 flex items-center justify-center text-[#606060] font-custom text-xs">
                          No Image
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Bottom: Text Information */}
                  <div className="relative w-full flex-1 p-6 pt-1 flex flex-col justify-start z-10 pointer-events-none overflow-hidden max-h-[50%]">
                    <motion.p
                      layoutId={`label-${post._id}`}
                      className="text-[#606060] text-[10px] md:text-xs font-bold tracking-widest uppercase mb-1"
                    >
                      {post.scrollLabel}
                    </motion.p>
                    <motion.h3
                      layoutId={`title-${post._id}`}
                      className={`${post.title.length > 70
                          ? "text-xs sm:text-sm md:text-base"
                          : post.title.length > 45
                            ? "text-sm sm:text-base md:text-lg"
                            : post.title.length > 25
                              ? "text-base sm:text-lg md:text-xl overflow-hidden text-ellipsis"
                              : "text-lg sm:text-xl md:text-2xl"
                        } font-bold text-[#5B0F1B] leading-tight drop-shadow-[0_1px_1px_rgba(255,255,255,0.5)] mb-2`}
                      style={{ fontFamily: "Cinzel, serif" }}
                    >
                      {post.title}
                    </motion.h3>

                    {/* Tags (Re-integrated for Parchment) */}
                    <motion.div layoutId={`tags-${post._id}`} className="flex flex-wrap gap-2">
                      {post.tags?.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-[#652500]/5 border border-[#5B0F1B]/15 rounded-md text-[9px] md:text-[10px] text-[#606060] uppercase tracking-wider font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </motion.div>
                  </div>
                </ParchmentScroll>
              </motion.div>
            );
          })}
        </motion.div>
      </div>



      {/* ── EXPANDED MODAL ── */}
      <AnimatePresence>
        {expandedId && activePost && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 md:p-12 bg-black/80 backdrop-blur-sm touch-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpandedId(null)}
          >
            <motion.div
              layoutId={`card-container-${expandedId}`}
              className="relative w-full max-w-6xl h-[70vh] md:h-[75vh] mt-28 bg-[#FFDEA4] rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row shadow-[#8B6914]/10"
              onClick={(e) => e.stopPropagation()} // Prevent external click from closing
            >
              {/* Close Button */}
              <button
                onClick={() => setExpandedId(null)}
                className="absolute top-8 right-10 md:top-10 md:right-10 z-[210] p-2 md:p-3 bg-black/50 text-white rounded-full hover:bg-[#8B6914] transition-all duration-300 backdrop-blur-md"
                aria-label="Close Scroll"
              >
                <X className="w-5 h-5 md:w-6 md:h-6" />
              </button>

              {/* Left Side: Dramatic Hero Image */}
              <div className="relative w-full md:w-2/5 min-h-[300px] md:min-h-full shrink-0 border-b md:border-b-0 md:border-r-0 pointer-events-none flex">
                <div className="absolute inset-0">
                  {activePost.mainImage && (
                    <Image
                      src={urlForImage(activePost.mainImage).url()}
                      alt={(activePost.mainImage.alt as string) || activePost.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover border-none outline-none"
                      priority
                    />
                  )}
                </div>
              </div>

              {/* Right Side: Content Container */}
              <div className="relative w-full md:w-3/5 h-full flex flex-col overflow-hidden bg-[#FFDEA4]">
                {/* Fixed Header (Title Area) */}
                <div className="shrink-0 p-8 sm:p-12 md:p-14 pb-0 relative">
                  <motion.p
                    layoutId={`label-${expandedId}`}
                    className="text-[#B62700] text-xs md:text-sm font-bold tracking-[0.3em] uppercase mb-3 md:mb-4"
                  >
                    {activePost.scrollLabel}
                  </motion.p>
                  <motion.h2
                    layoutId={`title-${expandedId}`}
                    className={`text-2xl sm:text-3xl lg:text-4xl font-bold leading-[1.1] mb-4 text-[#652500] pr-16`}
                    style={{ fontFamily: "Cinzel, serif" }}
                  >
                    {activePost.title}
                  </motion.h2>

                  {/* Publish Date */}
                  <div className="text-black/70 font-inter text-sm md:text-base font-medium tracking-wide mb-0 uppercase flex items-center gap-3">
                    <span className="w-8 h-[1px] bg-[#652500]/30" />
                    {new Date(activePost.publishedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </div>
                </div>

                {/* Scrollable Body (Tags + Gist) */}
                <div className="flex-1 overflow-y-auto custom-scrollbar px-8 sm:px-12 md:px-14 mr-6 md:mr-10 mb-6 pb-6 min-h-0">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 md:gap-3 mb-8">
                    {activePost.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 md:px-4 md:py-2 bg-[#652500]/5 rounded-full text-[10px] md:text-xs text-black border border-[#652500]/10 uppercase tracking-widest font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* The Gist */}
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="text-black font-inter text-base md:text-lg leading-relaxed md:leading-loose whitespace-pre-wrap break-words"
                  >
                    {activePost.gist}
                  </motion.p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

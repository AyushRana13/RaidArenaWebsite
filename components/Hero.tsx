"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="fixed pt-0 md:pt-36 inset-0 w-full h-screen bg-black z-0 overflow-hidden flex flex-col items-center">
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
      {/* Changed: Removed fixed aspect-ratio, using responsive width/height */}
      <div className="relative w-full md:w-auto h-[70vh] md:h-[85vh] mt-[8vh] md:mt-[5vh] flex justify-center items-end">
        {/* Mascot Wrapper */}
        <div
          className="relative h-full aspect-[4/5] md:aspect-square flex justify-center"
          style={{
            filter:
              "drop-shadow(0 0 1px #d38c11ff) drop-shadow(0 0 5px rgba(255,255,255,0.25))",
          }}
        >
          <Image
            src="/mascot.webp"
            alt="Raid Arena Lion"
            fill
            sizes="(max-width: 768px) 100vw, 800px"
            className="scale-[0.85] md:scale-[1.6]  md:translate-y-[20%] object-contain object-top select-none"
            priority
          />

          {/* ── THE LOCKED TEXT ── */}
          {/* Using fluid font sizes (clamp) so text size is relative to screen width */}
          <div
            className="absolute top-[30%] md:top-[35%] left-1/2 -translate-x-1/2 w-[180%] md:w-[220%] flex flex-col items-center text-center pointer-events-none"
            style={{
              filter:
                "drop-shadow(0 0 10px #d38c11ff) drop-shadow(0 0 30px rgba(255,255,255,0.25))",
            }}
          >
            <h1 className="flex flex-col gap-0 font-custom ">
              <span className="text-[clamp(1.3rem,8vw,4rem)] font-custom text-white uppercase tracking-tighter leading-[0.8] drop-shadow-2xl">
                Competition Market
              </span>
              <span className="text-[clamp(1.3rem,8vw,4rem)] font-custom text-sand-gradient uppercase tracking-tighter leading-[1.2] drop-shadow-2xl">
                on Solana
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

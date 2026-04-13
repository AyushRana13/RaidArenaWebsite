import Image from "next/image";

export default function Colosseum() {
  return (
    <section className="relative w-full h-[110vh] md:h-[130vh] flex flex-col justify-end z-10 overflow-hidden">
      {/* ── Layer 1: The Arena Image ── */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/colosseum.webp"
          alt="The Arena"
          fill
          className="object-cover object-bottom"
          priority
        />
      </div>

      {/* ── Layer 2: The Top Shadow (The Physical Edge) ── */}
      <div className="absolute top-0 inset-x-0 h-48 md:h-64 z-10 pointer-events-none" />

      {/* ── Layer 3: The Bottom Blend ── */}
      <div className="relative z-20 h-24 md:h-48 w-full bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}

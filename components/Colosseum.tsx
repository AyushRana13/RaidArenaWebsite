import Image from "next/image";

export default function Colosseum() {
  return (
    <section className="relative w-full h-[110vh] md:h-[130vh] flex flex-col justify-end z-10 overflow-hidden">
      {/* ── Layer 1: The Arena Image ── */}
      <div className="absolute inset-0 w-full h-full">
        {/* The Arena image restored from github main repository */}
        <Image
          src="/colosseum.webp"
          alt="The Arena"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
      </div>

      {/* ── Layer 2: The Top Shadow (The Physical Edge) ── 
          As this section rises from the bottom of the screen, this gradient 
          makes it look like it's casting a dark shadow over the Hero mascot. 
      */}
      <div className="absolute top-0 inset-x-0 h-48 md:h-64 z-10 pointer-events-none" />

      {/* ── Optional: Atmospheric Text inside the Arena ── */}

      {/* ── Layer 3: The Bottom Blend (The Mattle Secret) ── 
          This gradient fades seamlessly from transparent into the EXACT hex color 
          (#918673) of the About.tsx background. This destroys the "hard edge" 
          and melts the image into the next section.
      */}
      <div className="relative z-20 h-64 md:h-[40vh] w-full bg-gradient-to-b from-[#000]/90 to-[#000] pointer-events-none" />
    </section>
  );
}

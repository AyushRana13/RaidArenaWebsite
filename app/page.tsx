import Hero from "@/components/Hero";
import Colosseum from "@/components/Colosseum";
import About from "@/components/About";
import History from "@/components/History";

export default function Home() {
  return (
    <main className="relative w-full bg-black">
      {/* ── LAYER 0: The Fixed Background (Mascot) ── */}
      <Hero />

      {/* ── LAYER 1: The Scrolling Content Stack ── */}
      <div className="relative z-10">
        {/* The "Window" Spacer: 
            This is an invisible 100vh block. Because it's transparent, 
            the user sees the fixed Hero through it. As they scroll, this 
            moves up, dragging the Colosseum up behind it. */}
        <div className="w-full h-[100svh] pointer-events-none" />

        {/* Section 2: The Rising Curtain */}
        <Colosseum />

        {/* Section 3: The Spotlight Teleprompter */}
        <About />

        {/* Section 4: The Timeline */}
        <History />

        {/* ── Placeholders for Future Sections ── */}
        <section
          id="fight-for-honor"
          className="w-full min-h-screen bg-neutral-950 flex items-center justify-center"
        >
          <p className="font-display text-white/10 text-sm uppercase tracking-widest">
            Fight for Honor — Coming Soon
          </p>
        </section>

        <section
          id="bibliothica"
          className="w-full min-h-screen bg-[#0d0c0a] flex items-center justify-center"
        >
          <p className="font-display text-white/10 text-sm uppercase tracking-widest">
            Bibliothica — Coming Soon
          </p>
        </section>
      </div>
    </main>
  );
}

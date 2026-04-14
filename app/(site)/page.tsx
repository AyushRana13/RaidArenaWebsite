import { Suspense } from "react";
import Hero from "@/components/Hero";
import Colosseum from "@/components/Colosseum";
import About from "@/components/About";
import History from "@/components/History";
import FightForHonor from "@/components/FightForHonor";
import { Bibliothica } from "@/components/Bibliothica";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main id="home" className="relative w-full bg-black">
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

        <FightForHonor />

        {/* Section 6: Bibliothica (Wrapped in Suspense to fix tab loading icon) */}
        <Suspense
          fallback={
            <section className="py-20 text-center text-[#8B6914] font-custom animate-pulse">
              <p>Gathering scrolls from the archives...</p>
            </section>
          }
        >
          <Bibliothica />
        </Suspense>

        <Footer />
      </div>
    </main>
  );
}

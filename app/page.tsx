import Hero from "@/components/Hero";
import About from "@/components/About";
import History from "@/components/History";
import FightForHonor from "@/components/FightForHonor";

export default function Home() {
  return (
    <main className="w-full">
      {/* ── Section 1: Hero ── */}
      <Hero />

      {/* ── Section 2: What is Raid Arena? ── */}
      <About />

      {/* ── Section 3: History of Prediction Markets ── */}
      <History />

      {/* ── Section 4: Fight for Honor ── */}
      <FightForHonor />

      {/* ── Section 5: Bibliothica — placeholder ── */}
      {/* TODO: Implement "Bibliothica" section with Supabase CMS integration */}
      <section
        id="bibliothica"
        aria-label="Bibliothica — coming soon"
        className="w-full min-h-screen bg-[#0d0c0a] flex items-center justify-center"
      >
        <p className="font-display text-white/10 text-sm uppercase tracking-widest">
          Bibliothica — Coming Soon
        </p>
      </section>
    </main>
  );
}

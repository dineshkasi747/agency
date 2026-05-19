import { Hero } from "@/components/sections/Hero";
import { CinematicReveal } from "@/components/sections/CinematicReveal";
import { SystemsNominal } from "@/components/sections/SystemsNominal";

export default function Home() {
  return (
    <main>
      <Hero />
      <CinematicReveal />
      <SystemsNominal />
    </main>
  );
}

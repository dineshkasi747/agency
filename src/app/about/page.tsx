"use client";

import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { HudFrame } from "@/components/ui/HudFrame";

export default function AboutPage() {
  return (
    <main className="relative min-h-screen pt-32 pb-24 px-6 md:px-10 overflow-hidden">
      {/* Background Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(100% 100% at 50% 0%, transparent 30%, rgba(212,162,47,0.1) 70%, transparent 100%)",
        }}
      />

      <div className="pointer-events-none absolute left-6 top-32 text-accent md:left-10">
        <HudFrame corner="tl" size={26} />
      </div>
      <div className="pointer-events-none absolute right-6 top-32 text-accent md:right-10">
        <HudFrame corner="tr" size={26} />
      </div>

      <div className="mx-auto max-w-[1000px] mt-12 md:mt-24">
        <AnimatedSection className="flex flex-col gap-10">
          <AnimatedItem>
            <EyebrowBadge>INITIATIVE // ABOUT US</EyebrowBadge>
          </AnimatedItem>

          <AnimatedItem>
            <h1 className="font-sans text-5xl font-semibold leading-[0.95] tracking-tighter text-foreground md:text-7xl">
              Engineering the <span className="text-accent">Web.</span>
            </h1>
          </AnimatedItem>

          <AnimatedItem>
            <p className="font-sans text-lg leading-relaxed text-zinc-400 max-w-[60ch]">
              At Stark Web Solutions, we don't just build websites; we engineer digital platforms that scale.
              Drawing inspiration from cutting-edge tech and high-performance systems, we deliver pixel-perfect,
              blazing-fast experiences for modern brands.
            </p>
          </AnimatedItem>

          <AnimatedItem className="grid md:grid-cols-2 gap-8 mt-12">
            <div className="card-surface p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-30 group-hover:opacity-100 transition-opacity">
                <HudFrame corner="tr" size={20} />
              </div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent mb-4">
                Our Mission
              </h3>
              <p className="text-zinc-300 leading-relaxed text-sm">
                To equip businesses with the digital armor they need to thrive in a competitive landscape.
                We believe in code as a craft, design as communication, and performance as a baseline.
              </p>
            </div>

            <div className="card-surface p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-30 group-hover:opacity-100 transition-opacity">
                <HudFrame corner="tr" size={20} />
              </div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent mb-4">
                Our Approach
              </h3>
              <p className="text-zinc-300 leading-relaxed text-sm">
                We combine the latest web technologies (Next.js, React, WebGL) with meticulous
                attention to detail, ensuring every product is not just functional, but extraordinary.
              </p>
            </div>
          </AnimatedItem>
        </AnimatedSection>
      </div>
    </main>
  );
}

"use client";

import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { HudFrame } from "@/components/ui/HudFrame";

export default function ContactPage() {
  return (
    <main className="relative min-h-screen pt-32 pb-24 px-6 md:px-10 overflow-hidden">
      {/* Background Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(100% 100% at 50% 50%, transparent 30%, rgba(212,162,47,0.08) 70%, transparent 100%)",
        }}
      />

      <div className="mx-auto max-w-[800px] mt-12 md:mt-24">
        <AnimatedSection className="flex flex-col gap-10">
          <AnimatedItem>
            <EyebrowBadge>COMM LINK // ESTABLISH CONNECTION</EyebrowBadge>
          </AnimatedItem>

          <AnimatedItem>
            <h1 className="font-sans text-5xl font-semibold leading-[0.95] tracking-tighter text-foreground md:text-7xl">
              Initiate <span className="text-accent">Protocol.</span>
            </h1>
          </AnimatedItem>

          <AnimatedItem>
            <p className="font-sans text-lg leading-relaxed text-zinc-400 max-w-[50ch]">
              Ready to upgrade your digital armor? Establish a secure connection below, and our engineering team will get back to you immediately.
            </p>
          </AnimatedItem>

          <AnimatedItem className="mt-8">
            <div className="card-surface p-8 md:p-12 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-30">
                <HudFrame corner="tr" size={20} />
              </div>
              <div className="absolute bottom-0 left-0 p-4 opacity-30">
                <HudFrame corner="bl" size={20} />
              </div>
              
              <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent">
                    Identifier (Name)
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="bg-black/50 border border-white/10 rounded-none px-4 py-3 text-foreground font-sans focus:outline-none focus:border-accent transition-colors"
                    placeholder="Tony Stark"
                  />
                </div>
                
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent">
                    Comm Channel (Email)
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="bg-black/50 border border-white/10 rounded-none px-4 py-3 text-foreground font-sans focus:outline-none focus:border-accent transition-colors"
                    placeholder="t.stark@starkindustries.com"
                  />
                </div>
                
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent">
                    Objective (Message)
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="bg-black/50 border border-white/10 rounded-none px-4 py-3 text-foreground font-sans focus:outline-none focus:border-accent transition-colors resize-none"
                    placeholder="We need to build a suit of armor around the world..."
                  />
                </div>
                
                <button
                  type="submit"
                  className="mt-4 group inline-flex items-center justify-center gap-2 bg-accent/10 border border-accent/50 px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-accent hover:bg-accent/20 transition-all duration-200"
                >
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(212,162,47,0.85)] group-hover:animate-pulse" />
                  Transmit Signal
                </button>
              </form>
            </div>
          </AnimatedItem>
        </AnimatedSection>
      </div>
    </main>
  );
}

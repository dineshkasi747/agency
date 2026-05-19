"use client";

import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { HudFrame } from "@/components/ui/HudFrame";
import { ArrowUpRight } from "@phosphor-icons/react";

const projects = [
  {
    id: "p1",
    title: "Project Alpha",
    category: "E-Commerce",
    metrics: "2.4s Load Time",
    description: "A headless Shopify integration engineered for maximum conversion."
  },
  {
    id: "p2",
    title: "System Bravo",
    category: "SaaS Platform",
    metrics: "99.99% Uptime",
    description: "Complex dashboard architecture with real-time data visualization."
  },
  {
    id: "p3",
    title: "Protocol Charlie",
    category: "Corporate Site",
    metrics: "100/100 Lighthouse",
    description: "Award-winning corporate identity and high-performance landing page."
  },
  {
    id: "p4",
    title: "Network Delta",
    category: "Web3 App",
    metrics: "0.01s Latency",
    description: "Decentralized application interface with custom webgl interactions."
  }
];

export default function PortfolioPage() {
  return (
    <main className="relative min-h-screen pt-32 pb-24 px-6 md:px-10 overflow-hidden">
      {/* Background Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(100% 100% at 20% 80%, transparent 30%, rgba(212,162,47,0.08) 70%, transparent 100%)",
        }}
      />

      <div className="mx-auto max-w-[1200px] mt-12 md:mt-24">
        <AnimatedSection className="flex flex-col gap-10">
          <AnimatedItem>
            <EyebrowBadge>ARCHIVES // PAST DEPLOYMENTS</EyebrowBadge>
          </AnimatedItem>

          <AnimatedItem>
            <h1 className="font-sans text-5xl font-semibold leading-[0.95] tracking-tighter text-foreground md:text-7xl max-w-[15ch]">
              Deployment <span className="text-accent">Logs.</span>
            </h1>
          </AnimatedItem>

          <AnimatedItem className="grid md:grid-cols-2 gap-6 mt-12">
            {projects.map((project) => (
              <div key={project.id} className="card-surface p-6 md:p-10 relative overflow-hidden group flex flex-col min-h-[300px]">
                <div className="absolute top-0 left-0 p-4 opacity-30 group-hover:opacity-100 transition-opacity">
                  <HudFrame corner="tl" size={20} />
                </div>
                
                <div className="flex justify-between items-start mb-auto">
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                    {project.category}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    {project.metrics}
                  </span>
                </div>
                
                <div className="mt-8">
                  <h3 className="font-sans text-3xl font-semibold tracking-tight text-foreground mb-4">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 leading-relaxed text-sm mb-6 max-w-[40ch]">
                    {project.description}
                  </p>
                  
                  <button className="group/btn inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-foreground backdrop-blur-md transition-all duration-200 hover:bg-white/[0.08]">
                    View Archive
                    <ArrowUpRight
                      size={12}
                      weight="bold"
                      className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    />
                  </button>
                </div>
              </div>
            ))}
          </AnimatedItem>
        </AnimatedSection>
      </div>
    </main>
  );
}

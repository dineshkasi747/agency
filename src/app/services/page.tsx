"use client";

import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { HudFrame } from "@/components/ui/HudFrame";

const services = [
  {
    id: "s1",
    title: "Web Development",
    description: "High-performance, scalable web applications built with Next.js and React. Engineered for speed and SEO.",
    tech: ["Next.js", "React", "TypeScript", "Node.js"]
  },
  {
    id: "s2",
    title: "UI/UX Design",
    description: "Pixel-perfect, conversion-optimized interfaces. We design digital experiences that look premium and feel intuitive.",
    tech: ["Figma", "Framer Motion", "Tailwind CSS"]
  },
  {
    id: "s3",
    title: "Performance Optimization",
    description: "Audit and optimize existing platforms. We shave milliseconds off load times and achieve 100/100 Lighthouse scores.",
    tech: ["Web Vitals", "Edge Caching", "Asset Optimization"]
  },
  {
    id: "s4",
    title: "E-Commerce Solutions",
    description: "Custom storefronts designed to convert. Seamless checkout flows and lightning-fast product pages.",
    tech: ["Shopify Headless", "Stripe", "Vercel"]
  }
];

export default function ServicesPage() {
  return (
    <main className="relative min-h-screen pt-32 pb-24 px-6 md:px-10 overflow-hidden">
      {/* Background Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(100% 100% at 80% 20%, transparent 30%, rgba(212,162,47,0.08) 70%, transparent 100%)",
        }}
      />

      <div className="mx-auto max-w-[1200px] mt-12 md:mt-24">
        <AnimatedSection className="flex flex-col gap-10">
          <AnimatedItem>
            <EyebrowBadge>CAPABILITIES // OUR SERVICES</EyebrowBadge>
          </AnimatedItem>

          <AnimatedItem>
            <h1 className="font-sans text-5xl font-semibold leading-[0.95] tracking-tighter text-foreground md:text-7xl max-w-[15ch]">
              Architecting <span className="text-accent">Solutions.</span>
            </h1>
          </AnimatedItem>

          <AnimatedItem className="grid md:grid-cols-2 gap-8 mt-12">
            {services.map((service) => (
              <div key={service.id} className="card-surface p-8 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                <div className="absolute top-0 right-0 p-4 opacity-30 group-hover:opacity-100 transition-opacity">
                  <HudFrame corner="tr" size={20} />
                </div>
                
                <h3 className="font-sans text-2xl font-semibold tracking-tight text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed text-sm mb-6 max-w-[40ch]">
                  {service.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {service.tech.map(t => (
                    <span key={t} className="px-2 py-1 rounded bg-white/5 border border-white/10 font-mono text-[9px] uppercase tracking-widest text-zinc-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </AnimatedItem>
        </AnimatedSection>
      </div>
    </main>
  );
}

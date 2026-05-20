"use client";

import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { HudFrame } from "@/components/ui/HudFrame";

const services = [
  {
    id: "s1",
    title: "SEO & Google Ads",
    subtitle: "Strategy and Handling",
    description: "Search Engine Optimization, otherwise known as SEO, is a digital marketing strategy that focuses on increasing the traffic to your website through organic search engine results, primarily in Google. SEO marketing can be considered a 'natural' or 'earned' strategy because you haven't paid Google to appear at the top of their search engine results page (SERP). We provide ROI focused SEO services.",
    videoUrl: "/videos/seo-background.mp4"
  },
  {
    id: "s2",
    title: "Website & App",
    subtitle: "Design and Development",
    description: "Your business needs a place to exist online. Create a website that houses every part of your online business in one place. Showcase your products, publish your content, and include all those boring but necessary terms and conditions as well. We are a team of highly experienced website designers and developers.",
    videoUrl: "/videos/web-wireframe.mp4"
  },
  {
    id: "s3",
    title: "Social Media",
    subtitle: "Strategy and Handling",
    description: "Our full-funnel Facebook & Instagram ad campaigns combine authentic messaging with eye-catching imagery to convey your brand story to the granular audiences.",
    videoUrl: "/videos/social-icons.mp4"
  },
  {
    id: "s4",
    title: "Branding",
    subtitle: "Strategy and Implementation",
    description: "There is no cookie cutter approach for taking your brand to the next level. Through data, discipline, and tenacity, we ensure your most effective story is delivered on-point and at a place where your audience will take action. We help you distinguish your brand and reach a potential you didn't even know existing by connecting data to insights and turning that into a winning marketing strategy.",
    videoUrl: "/videos/branding-red.mp4"
  }
];

export default function ServicesPage() {
  return (
    <main className="relative min-h-screen pt-32 pb-0 overflow-hidden">
      {/* Background Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(100% 100% at 80% 20%, transparent 30%, rgba(212,162,47,0.08) 70%, transparent 100%)",
        }}
      />

      <AnimatedSection className="flex flex-col gap-10">
        <div className="mx-auto max-w-[1200px] w-full px-6 md:px-10">
          <AnimatedItem>
            <EyebrowBadge>Best Digital Marketing Services in Vizag</EyebrowBadge>
          </AnimatedItem>

          <AnimatedItem>
            <h1 className="font-sans text-5xl font-semibold leading-[0.95] tracking-tighter text-foreground md:text-7xl max-w-[20ch]">
              Digital Marketing <span className="text-accent">For Your Brand.</span>
            </h1>
          </AnimatedItem>

          <AnimatedItem>
            <p className="font-sans text-lg leading-relaxed text-zinc-400 max-w-[65ch] mt-4">
              Accelerate Growth with ROI-Driven Digital Marketing. We're based in Vizag.
              <br /><br />
              We provide ROI-focused SEO, Paid Search, Social Media Marketing, website development and digital marketing services through campaigns for national, regional & local businesses. We are a digital marketing company based in Vizag & Hyderabad. Partner with us for the best digital marketing services in Vizag, and let's elevate your brand to new heights.
            </p>
          </AnimatedItem>
        </div>

        <div className="flex flex-col w-full mt-12">
          {services.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <AnimatedItem key={service.id} className="relative w-full border-t border-white/5 bg-black/40">
                {/* Background Video */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="object-cover w-full h-full opacity-40 mix-blend-screen"
                  >
                    <source src={service.videoUrl} type="video/mp4" />
                  </video>
                  {/* Gradient Overlay for Readability */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${isEven ? 'from-background via-background/90 to-transparent' : 'from-transparent via-background/90 to-background'}`} />
                </div>

                <div className={`relative z-10 mx-auto max-w-[1400px] flex px-6 md:px-10 py-20 md:py-32 ${isEven ? 'justify-start' : 'justify-end'}`}>
                  <div className="card-surface p-8 md:p-12 max-w-[550px] relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                    <div className="absolute top-0 right-0 p-4 opacity-30 group-hover:opacity-100 transition-opacity">
                      <HudFrame corner="tr" size={24} />
                    </div>
                    
                    <h3 className="font-sans text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-2">
                      {service.title}
                    </h3>
                    <h4 className="font-mono text-[11px] md:text-xs uppercase tracking-[0.24em] text-accent mb-6">
                      {service.subtitle}
                    </h4>
                    <p className="text-zinc-300 leading-relaxed text-sm md:text-base mb-8">
                      {service.description}
                    </p>

                    <div className="flex items-center gap-4">
                      <button className="inline-flex items-center justify-center rounded-full bg-foreground px-6 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-background transition-transform hover:scale-105 active:scale-95">
                        Book Meeting
                      </button>
                      <button className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-foreground transition-all hover:bg-white/10 active:scale-95">
                        Call
                      </button>
                    </div>
                  </div>
                </div>
              </AnimatedItem>
            );
          })}
        </div>
      </AnimatedSection>
    </main>
  );
}

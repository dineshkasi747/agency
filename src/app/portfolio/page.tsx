"use client";

import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { HudFrame } from "@/components/ui/HudFrame";
import { motion } from "framer-motion";

export default function PortfolioPage() {
  const entertainmentClients = ["Coca-Cola", "TATA", "HP", "Kinley", "OYO"];
  const featuredIn = ["TOI", "Indian Express", "Hans India", "Dailyhunt", "The Hindu"];
  
  // Generating a grid of 20 placeholder clients for the big portfolio grid
  const portfolioGrid = Array.from({ length: 20 }, (_, i) => `Client ${i + 1}`);

  return (
    <main className="min-h-screen bg-background pt-24 pb-32">
      
      {/* OUR WORK HERO */}
      <section className="relative overflow-hidden py-32 bg-yellow-400/90 text-black">
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: "radial-gradient(black 1px, transparent 1px)",
              backgroundSize: "24px 24px"
            }}
          />
        </div>
        
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10 flex flex-col items-center text-center">
          <AnimatedSection>
            <AnimatedItem>
              <h1 className="font-sans text-[clamp(4rem,10vw,8rem)] font-black uppercase tracking-tighter">
                Our Work
              </h1>
            </AnimatedItem>
          </AnimatedSection>
        </div>
      </section>

      {/* LET'S TALK RESULTS */}
      <section className="relative overflow-hidden py-32 border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-background to-background" />
        
        <div className="relative mx-auto max-w-[1400px] px-6 md:px-10">
          <AnimatedSection className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
            
            {/* Text Side */}
            <div className="flex-1 text-center md:text-left z-10">
              <AnimatedItem>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 mb-6">
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  <span className="font-mono text-xs uppercase tracking-widest text-blue-400">Data-Driven Growth</span>
                </div>
              </AnimatedItem>
              <AnimatedItem>
                <h2 className="font-sans text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-blue-600 mb-6 pb-2">
                  Let's Talk Results.
                </h2>
              </AnimatedItem>
              <AnimatedItem>
                <p className="font-sans text-lg md:text-xl leading-relaxed text-zinc-400 max-w-[35ch] mx-auto md:mx-0">
                  From AdWords management to remarketing, conversion rate optimization, and large-scale sales campaigns, our digital marketing agency in vizag helps clients achieve better results through creative and data-driven online and offline advertising strategies.
                </p>
              </AnimatedItem>
            </div>

            {/* Illustration Side - Premium Dashboard Simulation */}
            <div className="flex-1 w-full max-w-[600px] md:max-w-none relative z-10">
              <AnimatedItem className="relative aspect-[4/3] w-full flex items-center justify-center">
                
                {/* Background Glows */}
                <div className="absolute w-[80%] h-[80%] bg-blue-600/20 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute w-[60%] h-[60%] bg-cyan-400/20 rounded-full blur-[80px]" style={{ animationDelay: '1s' }} />

                {/* Main Glass Panel */}
                <div className="relative w-[90%] h-[85%] bg-zinc-950/40 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col p-6">
                  
                  {/* Decorative Header */}
                  <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                      <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    </div>
                    <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">Campaign Overview</span>
                  </div>

                  {/* Simulated Graph */}
                  <div className="relative flex-1 flex items-end justify-between gap-2 px-4 pb-8">
                    {/* Bars */}
                    {[40, 55, 35, 70, 50, 85, 100].map((height, i) => (
                      <motion.div 
                        key={i}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${height}%` }}
                        transition={{ duration: 1, delay: i * 0.1, type: "spring" }}
                        viewport={{ once: true }}
                        className="w-full max-w-[40px] bg-gradient-to-t from-blue-600 to-cyan-400 rounded-t-sm relative group"
                      >
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-xs font-mono text-white">
                          +{height}%
                        </div>
                      </motion.div>
                    ))}
                    
                    {/* Line overlay */}
                    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                      <motion.path 
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        viewport={{ once: true }}
                        d="M0,80 Q50,60 100,70 T200,40 T300,50 T400,20 T500,10" 
                        fill="none" 
                        stroke="rgba(255,255,255,0.5)" 
                        strokeWidth="2" 
                        vectorEffect="non-scaling-stroke" 
                      />
                    </svg>
                  </div>
                </div>

                {/* Floating Metric Card 1 */}
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6, type: "spring" }}
                  viewport={{ once: true }}
                  animate={{ y: [0, -10, 0] }}
                  // @ts-ignore
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute -left-6 top-1/4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-xl"
                >
                  <p className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider mb-1">Conversion Rate</p>
                  <p className="font-sans text-3xl font-bold text-white">+342%</p>
                </motion.div>

                {/* Floating Metric Card 2 */}
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8, type: "spring" }}
                  viewport={{ once: true }}
                  animate={{ y: [0, 10, 0] }}
                  // @ts-ignore
                  transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                  className="absolute -right-4 bottom-1/4 bg-blue-600/30 backdrop-blur-xl border border-blue-400/30 rounded-2xl p-4 shadow-xl"
                >
                  <p className="font-mono text-[10px] text-blue-200 uppercase tracking-wider mb-1">Ad Spend ROI</p>
                  <p className="font-sans text-3xl font-bold text-white">28.4x</p>
                </motion.div>

              </AnimatedItem>
            </div>

          </AnimatedSection>
        </div>
      </section>

      {/* OUR CLIENTS */}
      <section className="relative overflow-hidden py-32 bg-zinc-950">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 text-center">
          
          <AnimatedSection className="mb-20">
            <AnimatedItem>
              <h2 className="font-sans text-4xl md:text-5xl font-bold tracking-tight text-foreground uppercase mb-6">
                Our Clients
              </h2>
            </AnimatedItem>
            <AnimatedItem>
              <p className="font-sans text-lg md:text-xl leading-relaxed text-zinc-400 max-w-[50ch] mx-auto">
                Our clients have put their sponsorships & advertising budget in our hands. We spend those budgets very wisely.
              </p>
            </AnimatedItem>
          </AnimatedSection>

          {/* Entertainment Campaigns */}
          <AnimatedSection className="mb-24">
            <AnimatedItem>
              <h3 className="font-sans text-2xl font-medium text-foreground mb-12">
                Entertainment Campaigns
              </h3>
            </AnimatedItem>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
              {entertainmentClients.map((client, i) => (
                <AnimatedItem key={client}>
                  <div className="w-32 h-16 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors">
                    <span className="font-mono text-sm uppercase tracking-wider text-zinc-300">{client}</span>
                  </div>
                </AnimatedItem>
              ))}
            </div>
          </AnimatedSection>

          {/* Large Portfolio Grid */}
          <AnimatedSection className="mb-24 max-w-[1000px] mx-auto">
            <AnimatedItem>
              <h3 className="font-sans text-2xl font-medium text-foreground mb-12">
                Client Portfolio of Our Digital Marketing Agency in Vizag
              </h3>
            </AnimatedItem>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {portfolioGrid.map((client, i) => (
                <AnimatedItem key={i}>
                  <div className="aspect-[3/2] bg-white/[0.02] border border-white/5 rounded-lg flex items-center justify-center hover:border-white/20 hover:bg-white/5 transition-all duration-300 group">
                    <span className="font-mono text-xs uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300 transition-colors">{client}</span>
                  </div>
                </AnimatedItem>
              ))}
            </div>
          </AnimatedSection>

          {/* Featured In */}
          <AnimatedSection>
            <AnimatedItem>
              <h3 className="font-sans text-xl text-zinc-400 mb-2">Featured in:</h3>
              <p className="font-sans text-sm text-zinc-500 mb-10">(Entertainment)</p>
            </AnimatedItem>
            <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
              {featuredIn.map((pub, i) => (
                <AnimatedItem key={pub}>
                  <div className="px-6 py-3 bg-white/5 border border-white/10 rounded flex items-center justify-center hover:bg-white/10 transition-colors">
                    <span className="font-serif text-sm md:text-base text-zinc-300">{pub}</span>
                  </div>
                </AnimatedItem>
              ))}
            </div>
          </AnimatedSection>

        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="relative overflow-hidden py-32 bg-background border-t border-white/5">
        <div className="mx-auto max-w-[1000px] px-6 md:px-10 text-center">
          <AnimatedSection className="flex flex-col items-center">
            
            <AnimatedItem>
              <h2 className="font-sans text-4xl md:text-5xl font-bold tracking-tight text-foreground uppercase mb-16">
                What Our Clients Say
              </h2>
            </AnimatedItem>

            <AnimatedItem className="w-full">
              <div className="relative bg-white/5 border border-white/10 rounded-2xl p-10 md:p-16 backdrop-blur-sm group hover:border-accent/50 transition-colors duration-500">
                {/* Large Quote Marks */}
                <div className="absolute top-6 left-8 text-6xl text-accent/20 font-serif leading-none">
                  &ldquo;
                </div>
                
                <p className="relative z-10 font-sans text-lg md:text-xl leading-relaxed text-zinc-300 mb-10 italic">
                  At Pinnacle Hospitals, patient trust and visibility are very important to us. Leadraft helped us enhance our digital presence with strategies tailored to the healthcare industry. From SEO to patient-centric campaigns, their work has made a measurable difference in how patients connect with us online.
                </p>

                <div className="flex items-center justify-end gap-4">
                  <div className="h-px w-12 bg-accent/60" />
                  <span className="font-mono text-sm md:text-base font-bold uppercase tracking-widest text-foreground">
                    Pinnacle Hospitals
                  </span>
                </div>

                <div className="absolute bottom-4 right-4 p-2 opacity-30 text-white group-hover:opacity-100 group-hover:text-accent transition-all duration-500">
                  <HudFrame corner="br" size={20} />
                </div>
              </div>
            </AnimatedItem>

          </AnimatedSection>
        </div>
      </section>

    </main>
  );
}

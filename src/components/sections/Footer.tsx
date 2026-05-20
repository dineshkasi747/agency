"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import Link from "next/link";
import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer
      id="footer"
      className="relative border-t border-white/5 bg-zinc-950 px-6 py-16 md:px-10 md:py-24 overflow-hidden"
    >
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover opacity-30 mix-blend-screen"
        >
          <source src="/videos/d_a_a_a_f_mp_.mp4" type="video/mp4" />
        </video>
        {/* Gradient overlay to ensure text is readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-950/40" />
      </div>

      {/* Dynamic Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent z-0 pointer-events-none" />

      <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col gap-16">
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-start">
          
          {/* Brand & Jarvis Signal */}
          <div className="flex flex-col gap-6 lg:max-w-[400px]">
            <div className="flex items-center gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.32em] text-foreground">
              <div className="relative w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)] animate-pulse" />
              Websutra / Systems
            </div>
            <p className="font-sans text-sm leading-relaxed text-zinc-400">
              Digital Marketing Company delivering innovative solutions to elevate your brand online. Engineered for absolute market dominance.
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="grid grid-cols-2 gap-x-12 gap-y-6 md:grid-cols-4">
            {/* Quick Links */}
            <div className="flex flex-col gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-blue-400">Menu</span>
              {[
                ["Home", "/"],
                ["About Us", "/about"],
                ["Services", "/services"],
                ["Portfolio", "/portfolio"],
                ["Contact Us", "/contact"],
              ].map(([name, url]) => (
                <Link key={name} href={url} className="group flex items-center gap-1">
                  <span className="font-sans text-sm font-medium text-zinc-400 transition-colors group-hover:text-white">
                    {name}
                  </span>
                </Link>
              ))}
            </div>

            {/* Legal */}
            <div className="flex flex-col gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-blue-400">Legal</span>
              {[
                ["Terms & Conditions", "#"],
                ["Privacy Policy", "#"],
                ["Refund Policy", "#"],
              ].map(([name, url]) => (
                <Link key={name} href={url} className="group flex items-center gap-1">
                  <span className="font-sans text-sm font-medium text-zinc-400 transition-colors group-hover:text-white">
                    {name}
                  </span>
                </Link>
              ))}
            </div>

            {/* Branch 1 */}
            <div className="flex flex-col gap-4 col-span-2 md:col-span-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-blue-400">HQ</span>
              <p className="font-sans text-xs leading-relaxed text-zinc-500">
                2nd Floor, Siddhartha Shreyas<br/>
                near City Towers, Narasimha Nagar<br/>
                Visakhapatnam, Andhra Pradesh 530024
              </p>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-4 col-span-2 md:col-span-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-blue-400">Comm</span>
              <a href="tel:+918978947415" className="font-mono text-xs text-zinc-400 hover:text-white transition-colors">
                T: +91 89789 47415
              </a>
              <a href="mailto:info@websutra.com" className="font-mono text-xs text-zinc-400 hover:text-white transition-colors">
                E: info@websutra.com
              </a>
            </div>
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/5 pt-8 font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-500 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span>J.A.R.V.I.S. Core Online &nbsp;&middot;&nbsp; All Systems Nominal</span>
          </div>
          <span>&copy; {new Date().getFullYear()} Websutra Marketing. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}

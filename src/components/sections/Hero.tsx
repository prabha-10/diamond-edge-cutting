"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-end pb-20 overflow-hidden bg-[#0D0D0D] diamond-pattern">
      {/* Background image overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/60 to-transparent"
        style={{ zIndex: 1 }}
      />
      {/* Placeholder background - replace with actual photo */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, #111 0%, #1a1a1a 40%, #0f0f0f 100%)",
          zIndex: 0,
        }}
      />
      {/* Accent diagonal */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full opacity-10"
        style={{
          background: "linear-gradient(135deg, transparent 0%, #CC1C1C 100%)",
          zIndex: 0,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center gap-2 mb-6"
        >
          <div className="w-2 h-2 bg-[#CC1C1C] rotate-45 flex-shrink-0" />
          <span className="text-white/60 text-sm uppercase tracking-widest font-medium">
            Established 2008 &bull; Dubai, UAE
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="font-barlow font-black text-white leading-[0.92] tracking-tight mb-8"
          style={{ fontSize: "clamp(3rem, 9vw, 9rem)" }}
        >
          When getting it
          <br />
          wrong is not
          <br />
          <span className="text-[#CC1C1C]">an option.</span>
        </motion.h1>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          {/* Descriptor */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-white/60 text-lg max-w-md leading-relaxed"
          >
            GCC&rsquo;s specialist demolition contractor. Robotic demolition, precision saw cutting,
            and controlled demolition for the region&rsquo;s most complex projects.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center gap-4"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#CC1C1C] text-white font-semibold uppercase tracking-wider text-sm rounded-full hover:bg-[#a31515] transition-colors"
            >
              Request a Consultation
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm uppercase tracking-wider transition-colors"
            >
              View Projects
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

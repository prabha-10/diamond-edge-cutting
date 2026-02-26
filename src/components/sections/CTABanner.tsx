"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTABanner() {
  return (
    <section className="relative bg-[#CC1C1C] overflow-hidden py-16 lg:py-20">
      {/* Diamond pattern overlay */}
      <div className="absolute inset-0 opacity-20 diamond-pattern" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2
            className="font-barlow font-black text-white leading-tight"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
          >
            Ready to start your project?
          </h2>
          <p className="text-white/70 mt-2 text-sm">
            Talk to a specialist. We respond to all enquiries within 24 hours.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex-shrink-0"
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-[#CC1C1C] font-bold uppercase tracking-wider text-sm rounded-full hover:bg-white/90 transition-colors"
          >
            Request a Consultation
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

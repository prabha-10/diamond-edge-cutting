"use client";

import { motion } from "framer-motion";

const clients = [
  "Emaar", "Dutco", "Al Tayer", "Khansaheb", "ALEC",
  "Refcon", "Shamal", "Vale", "Drydocks World", "Modon",
  "Engineering Office", "ENOC", "Al Naboodah", "DMT KPS",
];

export function Clients() {
  return (
    <section className="bg-[#f5f5f5] diamond-pattern-light py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center gap-2 mb-12">
          <div className="w-2 h-2 bg-[#CC1C1C] rotate-45 flex-shrink-0" />
          <span className="text-[#6b6b6b] text-xs uppercase tracking-widest font-semibold">
            Trusted by the GCC&rsquo;s most demanding clients
          </span>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-x-4 gap-y-6">
          {clients.map((client, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="flex items-center justify-center py-3 px-2"
            >
              <span className="font-barlow font-700 text-[#111]/50 hover:text-[#111] text-sm uppercase tracking-wider transition-colors text-center">
                {client}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

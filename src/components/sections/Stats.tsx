"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "30+", label: "Years Combined Experience" },
  { value: "100+", label: "Trained Professionals" },
  { value: "3x ISO", label: "Certified (9001, 14001, 45001)" },
  { value: "GWR", label: "Guinness World Record Holder" },
];

export function Stats() {
  return (
    <section className="bg-[#f5f5f5] diamond-pattern-light border-b border-black/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-black/10">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="text-center lg:px-10"
            >
              <div
                className="font-barlow font-black text-[#111] mb-1"
                style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
              >
                {stat.value}
              </div>
              <div className="text-xs uppercase tracking-widest text-[#6b6b6b]">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

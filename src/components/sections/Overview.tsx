"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Award, Users } from "lucide-react";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Triple ISO Certified",
    desc: "ISO 9001, ISO 14001, and ISO 45001 — quality, environment, and occupational health.",
  },
  {
    icon: Award,
    title: "G+12 Approved",
    desc: "One of the few Dubai Municipality G+12 approved specialist demolition contractors in the UAE.",
  },
  {
    icon: Users,
    title: "100+ Professionals",
    desc: "A dedicated team of highly trained specialists, ready to mobilise across the GCC.",
  },
];

export function Overview() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        {/* Left: text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 bg-[#CC1C1C] rotate-45 flex-shrink-0" />
            <span className="text-[#CC1C1C] text-xs uppercase tracking-widest font-semibold">Who We Are</span>
          </div>
          <h2
            className="font-barlow font-black text-[#111] leading-tight mb-6"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
          >
            The GCC&rsquo;s most trusted
            <br />
            specialist demolition
            <br />
            contractor.
          </h2>
          <p className="text-[#6b6b6b] text-lg leading-relaxed mb-6">
            Diamond Edge Cutting LLC is a leading specialist demolition contractor delivering safe,
            precise, and efficient solutions across all sectors of the construction industry.
          </p>
          <p className="text-[#6b6b6b] leading-relaxed mb-8">
            Established in 2008, we bring over 30 years of combined industry experience across Europe
            and the Middle East. Using advanced technology and modern methodologies, we execute both
            light and heavy demolition projects with speed, accuracy, and uncompromising safety
            standards.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-[#CC1C1C] font-semibold uppercase tracking-wider text-sm hover:gap-4 transition-all"
          >
            Our Story <ArrowRight size={16} />
          </Link>
        </motion.div>

        {/* Right: pillars */}
        <div className="space-y-6">
          {pillars.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex gap-5 p-6 border border-black/10 rounded-lg hover:border-[#CC1C1C]/40 transition-colors group"
            >
              <div className="w-10 h-10 bg-[#CC1C1C]/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#CC1C1C] transition-colors">
                <p.icon size={20} className="text-[#CC1C1C] group-hover:text-white transition-colors" />
              </div>
              <div>
                <h3 className="font-barlow font-700 text-[#111] text-lg mb-1">
                  {p.title}
                </h3>
                <p className="text-[#6b6b6b] text-sm leading-relaxed">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

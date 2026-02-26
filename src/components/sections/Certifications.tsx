"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Leaf, HeartPulse, Trophy, Building2 } from "lucide-react";

const certs = [
  {
    icon: ShieldCheck,
    code: "ISO 9001",
    title: "Quality Management",
    desc: "Internationally recognised quality management system.",
  },
  {
    icon: Leaf,
    code: "ISO 14001",
    title: "Environmental Management",
    desc: "Certified commitment to minimising environmental impact.",
  },
  {
    icon: HeartPulse,
    code: "ISO 45001",
    title: "Occupational Health & Safety",
    desc: "Zero-harm culture backed by international certification.",
  },
  {
    icon: Building2,
    code: "G+12",
    title: "Dubai Municipality Approved",
    desc: "One of few G+12 approved specialist demolition contractors in the UAE.",
  },
  {
    icon: Trophy,
    code: "GWR",
    title: "Guinness World Record",
    desc: "Internationally recognised for record-breaking specialist demolition performance.",
  },
];

export function Certifications() {
  return (
    <section className="bg-[#0D0D0D] diamond-pattern py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 bg-[#CC1C1C] rotate-45 flex-shrink-0" />
              <span className="text-[#CC1C1C] text-xs uppercase tracking-widest font-semibold">
                Certifications & Accreditations
              </span>
            </div>
            <h2
              className="font-barlow font-black text-white leading-tight mb-6"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
            >
              The credentials that
              <br />
              justify the choice.
            </h2>
            <p className="text-white/50 leading-relaxed">
              Every certification DEC holds serves one purpose: giving the Project Director the
              documentation to say with total confidence — we chose the best available specialist.
            </p>
          </div>

          {/* Right: cert grid */}
          <div className="space-y-4">
            {certs.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="flex items-center gap-5 p-5 bg-[#1a1a1a] border border-white/10 rounded-lg hover:border-[#CC1C1C]/40 transition-colors group"
              >
                <div className="w-12 h-12 bg-[#CC1C1C]/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#CC1C1C] transition-colors">
                  <cert.icon size={22} className="text-[#CC1C1C] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-0.5">
                    <span className="font-barlow font-800 text-white text-sm uppercase tracking-widest">
                      {cert.code}
                    </span>
                    <span className="text-white/40 text-xs">&mdash;</span>
                    <span className="text-white/70 text-sm font-medium">{cert.title}</span>
                  </div>
                  <p className="text-white/40 text-xs leading-relaxed">{cert.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

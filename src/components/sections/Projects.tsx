"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const featured = [
  {
    name: "One Za'abeel",
    location: "Dubai, UAE",
    scope: "Wire sawing and controlled demolition of Waler Beams",
    category: "Infrastructure",
  },
  {
    name: "Dubai International Airport – Concourse 4",
    location: "Dubai, UAE",
    scope: "Controlled demolition of 23 Northern Apron Buildings",
    category: "Airports",
  },
  {
    name: "Dubai Mall Fashion Dome",
    location: "Dubai, UAE",
    scope: "Return 9,692m² of shop units to shell & core",
    category: "Commercial",
  },
  {
    name: "Jumeirah Beach Hotel",
    location: "Dubai, UAE",
    scope: "Full hotel strip-out and disposal of debris",
    category: "Hotels",
  },
  {
    name: "Vale Oman Pelletiser Plant",
    location: "Sohar, Oman",
    scope: "Removal of refractory linings and controlled demolition",
    category: "Industrial",
  },
  {
    name: "Expo 2020 Enabling Works",
    location: "Dubai, UAE",
    scope: "Concrete demolition and recycling works",
    category: "Infrastructure",
  },
];

const categoryColors: Record<string, string> = {
  Airports: "border-blue-500/40 text-blue-400",
  Hotels: "border-amber-500/40 text-amber-400",
  Industrial: "border-orange-500/40 text-orange-400",
  Infrastructure: "border-green-500/40 text-green-400",
  Commercial: "border-purple-500/40 text-purple-400",
};

export function Projects() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 bg-[#CC1C1C] rotate-45 flex-shrink-0" />
              <span className="text-[#CC1C1C] text-xs uppercase tracking-widest font-semibold">Featured Projects</span>
            </div>
            <h2
              className="font-barlow font-black text-[#111] leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
            >
              Landmark projects.
              <br />
              Zero incidents.
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-[#CC1C1C] font-semibold uppercase tracking-wider text-sm hover:gap-4 transition-all flex-shrink-0"
          >
            All Projects <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((proj, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="border border-black/10 rounded-lg p-6 hover:border-[#CC1C1C]/40 hover:shadow-lg transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <span
                  className={`text-[10px] uppercase tracking-widest border px-3 py-1 rounded-full ${categoryColors[proj.category] || "border-gray-300 text-gray-500"}`}
                >
                  {proj.category}
                </span>
              </div>
              <h3 className="font-barlow font-700 text-[#111] text-lg mb-2 group-hover:text-[#CC1C1C] transition-colors">
                {proj.name}
              </h3>
              <p className="text-[#6b6b6b] text-xs uppercase tracking-wider mb-3">{proj.location}</p>
              <p className="text-[#6b6b6b] text-sm leading-relaxed">{proj.scope}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

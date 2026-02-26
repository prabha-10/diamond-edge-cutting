"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Robotic Demolition",
    desc: "The largest robotic demolition fleet in the GCC. Electric machines ideal for noise-constrained environments — airports, malls, and live industrial facilities. The mandated solution for refractory work across cement, steel, and aluminium plants.",
    tag: "Largest Fleet in GCC",
  },
  {
    number: "02",
    title: "Controlled Demolition",
    desc: "Major demolition projects using large machinery on all types of concrete and steel structures. High-rise buildings, chimney towers, hotels, bridges — executed with precision and full safety compliance.",
    tag: "Heavy & Conventional",
  },
  {
    number: "03",
    title: "Specialist Saw Cutting & Drilling",
    desc: "Wire sawing, wall sawing, track sawing, core drilling, floor sawing and road sawing. No limit on cutting depth. From large concrete sections to runways, piers, and underwater applications.",
    tag: "Precision Cutting",
  },
  {
    number: "04",
    title: "Strip Out / Shell & Core",
    desc: "Interior strip-out of residential, industrial, and commercial properties. Specialist work in operating hotels, airports, and shopping malls. Full eco-friendly approach to maximise recyclable material recovery.",
    tag: "Refurbishment Specialist",
  },
];

export function Services() {
  return (
    <section className="bg-[#0D0D0D] diamond-pattern py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Sticky left */}
          <div className="lg:w-1/3 lg:sticky lg:top-32 lg:self-start">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 bg-[#CC1C1C] rotate-45 flex-shrink-0" />
              <span className="text-[#CC1C1C] text-xs uppercase tracking-widest font-semibold">Demolition Services</span>
            </div>
            <h2
              className="font-barlow font-black text-white leading-tight mb-6"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
            >
              Solutions that
              <br />
              fit your project.
            </h2>
            <p className="text-white/50 leading-relaxed mb-8">
              From controlled demolition of high-rise structures to precise robotic work inside live airports —
              we have the capability, the certification, and the track record.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[#CC1C1C] font-semibold uppercase tracking-wider text-sm hover:gap-4 transition-all"
            >
              All Services <ArrowRight size={16} />
            </Link>
          </div>

          {/* Scrolling right */}
          <div className="lg:w-2/3 space-y-4">
            {services.map((svc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-[#1a1a1a] border border-white/10 rounded-lg overflow-hidden group hover:border-[#CC1C1C]/40 transition-colors"
              >
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <span className="font-barlow font-black text-white/20 text-5xl leading-none">
                      {svc.number}
                    </span>
                    <span className="text-[10px] text-[#CC1C1C] uppercase tracking-widest border border-[#CC1C1C]/30 px-3 py-1 rounded-full">
                      {svc.tag}
                    </span>
                  </div>
                  <h3 className="font-barlow font-700 text-white text-2xl mb-3">
                    {svc.title}
                  </h3>
                  <p className="text-white/50 leading-relaxed text-sm">{svc.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

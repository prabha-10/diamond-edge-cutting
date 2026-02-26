import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { CTABanner } from "@/components/sections/CTABanner";

const allProjects = [
  { name: "Dubai International Airport – Concourse 4", location: "Dubai, UAE", scope: "Controlled demolition of 23 Northern Apron Buildings and removal of debris off site", category: "Airports", year: "" },
  { name: "Abu Dhabi International Airport – A380 Stands & Aprons", location: "Abu Dhabi, UAE", scope: "Concrete cutting and drilling, controlled heavy and soft demolition", category: "Airports", year: "" },
  { name: "Dubai International Airport – Terminal 2", location: "Dubai, UAE", scope: "Concrete cutting and drilling, controlled heavy and soft demolition and removal of debris off site", category: "Airports", year: "" },
  { name: "DWC – Al Maktoum International Airport", location: "Dubai, UAE", scope: "Facade demolition", category: "Airports", year: "" },
  { name: "Jumeirah Beach Hotel", location: "Dubai, UAE", scope: "Hotel strip-out works and disposal of debris", category: "Hotels", year: "" },
  { name: "Marsa Al Arab", location: "Dubai, UAE", scope: "Demolition of 3,600 Bar, Verdana Beach Building and concrete elements on two breakwaters including slipway", category: "Hotels", year: "" },
  { name: "Vale Oman Pelletiser Plant", location: "Sohar, Oman", scope: "Removal of refractory linings, controlled demolition and disposal of debris", category: "Industrial", year: "" },
  { name: "Concrete Chimney Tower – Jebel Ali", location: "Dubai, UAE", scope: "Complete demolition of a 90m concrete chimney tower to ground level using a specially designed spider robotic machine", category: "Industrial", year: "" },
  { name: "Meena Plaza", location: "Abu Dhabi, UAE", scope: "Controlled demolition, wrapping and protection works", category: "Infrastructure", year: "" },
  { name: "One Za'abeel", location: "Dubai, UAE", scope: "Wire sawing and controlled demolition of Waler Beams", category: "Infrastructure", year: "" },
  { name: "Expo 2020 Enabling Works", location: "Dubai, UAE", scope: "Concrete demolition and recycling works", category: "Infrastructure", year: "" },
  { name: "Cleveland Clinic", location: "Abu Dhabi, UAE", scope: "Controlled demolition works (Cut & Carve) and disposal of debris", category: "Infrastructure", year: "" },
  { name: "ICD Brookfield", location: "Dubai, UAE", scope: "Demolition using robotic demolition machines", category: "Commercial", year: "" },
  { name: "Dubai Mall Fashion Dome", location: "Dubai, UAE", scope: "Return 9,692m² of shop units back to shell & core and disposal of debris", category: "Commercial", year: "" },
  { name: "Mall of the Emirates Remerchandising", location: "Dubai, UAE", scope: "Strip-out and removal of debris off site", category: "Commercial", year: "" },
  { name: "Deira City Centre Cinema Expansion", location: "Dubai, UAE", scope: "Controlled heavy and soft demolition and removal of debris off site", category: "Commercial", year: "" },
  { name: "Dubai Festival City Upgrade – Phase 1 & 2", location: "Dubai, UAE", scope: "Controlled heavy and soft demolition and removal of debris off site", category: "Commercial", year: "" },
];

const categories = ["All", "Airports", "Hotels", "Industrial", "Infrastructure", "Commercial"];

const categoryColors: Record<string, string> = {
  Airports: "border-blue-500/40 text-blue-400",
  Hotels: "border-amber-500/40 text-amber-400",
  Industrial: "border-orange-500/40 text-orange-400",
  Infrastructure: "border-green-500/40 text-green-400",
  Commercial: "border-purple-500/40 text-purple-400",
};

export default function Projects() {
  return (
    <main>
      <Nav />

      {/* Hero */}
      <section className="bg-[#0D0D0D] diamond-pattern pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 bg-[#CC1C1C] rotate-45" />
            <span className="text-[#CC1C1C] text-xs uppercase tracking-widest font-semibold">Projects</span>
          </div>
          <h1
            className="font-barlow font-black text-white leading-tight"
            style={{ fontSize: "clamp(2.5rem, 7vw, 7rem)" }}
          >
            A portfolio built on
            <br />
            <span className="text-[#CC1C1C]">zero compromise.</span>
          </h1>
          <p className="text-white/50 mt-6 text-lg max-w-xl leading-relaxed">
            From landmark Dubai developments to heavy industrial facilities across the GCC —
            every project delivered safely, on time, and to specification.
          </p>
        </div>
      </section>

      {/* Categories legend */}
      <section className="bg-[#f5f5f5] border-b border-black/10 py-6">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-wrap gap-3">
          {categories.map((cat) => (
            <span
              key={cat}
              className={`text-xs uppercase tracking-widest px-4 py-2 rounded-full border ${
                cat === "All"
                  ? "border-black/20 text-[#111] bg-white"
                  : categoryColors[cat] || "border-gray-300 text-gray-500"
              }`}
            >
              {cat}
            </span>
          ))}
        </div>
      </section>

      {/* Projects grid */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {allProjects.map((proj, i) => (
            <div
              key={i}
              className="border border-black/10 rounded-lg p-6 hover:border-[#CC1C1C]/40 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <span
                  className={`text-[10px] uppercase tracking-widest border px-3 py-1 rounded-full ${
                    categoryColors[proj.category] || "border-gray-300 text-gray-500"
                  }`}
                >
                  {proj.category}
                </span>
              </div>
              <h3 className="font-barlow font-700 text-[#111] text-lg mb-2 leading-snug">
                {proj.name}
              </h3>
              <p className="text-[#CC1C1C] text-xs uppercase tracking-wider mb-3">{proj.location}</p>
              <p className="text-[#6b6b6b] text-sm leading-relaxed">{proj.scope}</p>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
      <Footer />
    </main>
  );
}

import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { CTABanner } from "@/components/sections/CTABanner";

const demolitionServices = [
  {
    number: "01",
    title: "Robotic Demolition",
    desc: `Our specialised robotic demolition fleet — the largest of its type in the GCC — is used in applications where conventional methods are not viable. Trained operators work away from the workface with total control, ensuring safe operational completion in high-risk environments.

These electric machines are the perfect solution where noise and emissions are constant constraints, such as airports and malls. Robotic Demolition Machines are also specifically mandated for refractory work across the GCC, including cement plants, steel plants, and aluminium plants.`,
    tags: ["Airports", "Malls", "Industrial Plants", "Confined Spaces"],
  },
  {
    number: "02",
    title: "Controlled Demolition",
    desc: `We undertake major demolition projects using large demolition machinery on all types of concrete and steel structures. Typical projects include high-rise buildings, chimney towers, hotels, bridges, and structures of all scales.

Diamond Edge Cutting has a proven ability to adapt and diversify its plant and equipment to meet the demands of complicated demolition projects, while exceeding the highest safety standards and minimising environmental factors such as noise, dust, vibration, and emissions.`,
    tags: ["High-Rise", "Bridges", "Hotels", "Towers"],
  },
  {
    number: "03",
    title: "Specialist Saw Cutting & Drilling",
    subServices: [
      {
        name: "Wire Sawing",
        desc: "An environmentally friendly concrete cutting solution with minimal noise or air pollution. No limits on sawing depth — ideal for cutting large, deep sections including bridge sections, large beams, dams, retaining walls, and underwater applications.",
      },
      {
        name: "Wall Sawing / Track Sawing",
        desc: "Fast and accurate openings in reinforced concrete, brick, block, and masonry. Cuts flush to existing structures leaving a smooth, clean result without dust or vibration.",
      },
      {
        name: "Core Drilling",
        desc: "Electric, hydraulic, or pneumatic drill rigs for extremely accurate holes with no dust or vibration. Holes from 14mm to 600mm diameter, up to 24 metres deep. Vertical, horizontal, or angled through any material.",
      },
      {
        name: "Floor Sawing & Road / Apron Sawing",
        desc: "Accurate and efficient cutting of slab surfaces including roads, runways, bridges, piers, and floor slabs. Petrol, diesel, and electric saws available for indoor and outdoor applications.",
      },
    ],
    tags: ["Wire Sawing", "Wall Sawing", "Core Drilling", "Floor Sawing"],
  },
  {
    number: "04",
    title: "Strip Out / Shell & Core",
    desc: `Diamond Edge Cutting specialises in interior strip-out of residential, industrial, and commercial properties, typically for refurbishments, design changes, and changes of use in hotels, airports, and shopping malls — often requiring the building be restored to its original shell and core.

In keeping with our eco-friendly policy, we make every effort to maximise the amount of recyclable material salvaged from each project. We also undertake soft demolition of non-structural elements from inside and outside buildings, either as a whole strip-out package or as selected strip-out to the client's specification.`,
    tags: ["Hotels", "Airports", "Shopping Malls", "Eco-Friendly"],
  },
  {
    number: "05",
    title: "Refinery / Kiln Works / Tunnelling",
    desc: "Our robotic demolition machines are the ideal specialist equipment for safe demolition works in confined spaces. We specialise in removing slag from kilns in preparation for refractory lining works across aluminium, steel, and cement plants, and provide cost-effective solutions for underground tunnelling cross passages.",
    tags: ["Refineries", "Kilns", "Cement Plants", "Tunnelling"],
  },
];

const rentalEquipment = [
  {
    category: "Earthmoving & Excavation",
    items: ["Excavators", "Loaders"],
  },
  {
    category: "Material Handling & Lifting",
    items: ["Forklifts"],
  },
  {
    category: "Demolition Robots",
    items: ["Brokk Robots", "DXR Robots"],
  },
  {
    category: "Bulk Handling",
    items: ["Breakers", "Crushers", "Grabs", "Shears", "Other attachments"],
  },
];

export default function Services() {
  return (
    <main>
      <Nav />

      {/* Hero */}
      <section className="bg-[#0D0D0D] diamond-pattern pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 bg-[#CC1C1C] rotate-45" />
            <span className="text-[#CC1C1C] text-xs uppercase tracking-widest font-semibold">Services</span>
          </div>
          <h1
            className="font-barlow font-black text-white leading-tight"
            style={{ fontSize: "clamp(2.5rem, 7vw, 7rem)" }}
          >
            Specialist work
            <br />
            <span className="text-[#CC1C1C]">that others won&rsquo;t touch.</span>
          </h1>
        </div>
      </section>

      {/* Demolition Services */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-[#CC1C1C] rotate-45" />
            <span className="text-[#CC1C1C] text-xs uppercase tracking-widest font-semibold">Demolition Related Services</span>
          </div>
          <h2 className="font-barlow font-black text-[#111] text-4xl lg:text-5xl mb-16 leading-tight">
            Every scope. Every complexity.
          </h2>
          <div className="space-y-12">
            {demolitionServices.map((svc, i) => (
              <div
                key={i}
                className="grid lg:grid-cols-3 gap-8 border-t border-black/10 pt-10"
              >
                <div className="lg:col-span-1">
                  <span className="font-barlow font-black text-[#CC1C1C]/30 text-6xl leading-none block mb-4">
                    {svc.number}
                  </span>
                  <h3 className="font-barlow font-700 text-[#111] text-2xl mb-4">
                    {svc.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {svc.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] uppercase tracking-widest border border-[#CC1C1C]/30 text-[#CC1C1C] px-3 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-2">
                  {svc.desc ? (
                    <div className="space-y-4">
                      {svc.desc.split("\n\n").map((para, j) => (
                        <p key={j} className="text-[#6b6b6b] leading-relaxed">
                          {para}
                        </p>
                      ))}
                    </div>
                  ) : null}
                  {svc.subServices && (
                    <div className="grid sm:grid-cols-2 gap-5">
                      {svc.subServices.map((sub, j) => (
                        <div key={j} className="bg-[#f5f5f5] rounded-lg p-5">
                          <h4 className="font-barlow font-700 text-[#111] text-base mb-2">
                            {sub.name}
                          </h4>
                          <p className="text-[#6b6b6b] text-sm leading-relaxed">{sub.desc}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rental */}
      <section className="bg-[#0D0D0D] diamond-pattern py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-[#CC1C1C] rotate-45" />
            <span className="text-[#CC1C1C] text-xs uppercase tracking-widest font-semibold">Rental Related Services</span>
          </div>
          <h2 className="font-barlow font-black text-white text-4xl lg:text-5xl mb-16 leading-tight">
            Equipment rental
            <br />
            across the GCC.
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {rentalEquipment.map((cat, i) => (
              <div
                key={i}
                className="bg-[#1a1a1a] border border-white/10 rounded-lg p-6 hover:border-[#CC1C1C]/40 transition-colors"
              >
                <h3 className="font-barlow font-700 text-white text-lg mb-4">
                  {cat.category}
                </h3>
                <ul className="space-y-2">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-white/50 text-sm">
                      <div className="w-1.5 h-1.5 bg-[#CC1C1C] rotate-45 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </main>
  );
}

import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { CTABanner } from "@/components/sections/CTABanner";

const team = [
  { name: "AK", role: "Chief Executive Officer" },
  { name: "Rob", role: "General Manager" },
  { name: "Carl", role: "Commercial Director" },
  { name: "LK", role: "Finance Director" },
];

export default function About() {
  return (
    <main>
      <Nav />

      {/* Page hero */}
      <section className="bg-[#0D0D0D] diamond-pattern pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 bg-[#CC1C1C] rotate-45" />
            <span className="text-[#CC1C1C] text-xs uppercase tracking-widest font-semibold">About Us</span>
          </div>
          <h1
            className="font-barlow font-black text-white leading-tight"
            style={{ fontSize: "clamp(2.5rem, 7vw, 7rem)" }}
          >
            Built on precision.
            <br />
            <span className="text-[#CC1C1C]">Trusted on performance.</span>
          </h1>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 bg-[#CC1C1C] rotate-45" />
              <span className="text-[#CC1C1C] text-xs uppercase tracking-widest font-semibold">Our Story</span>
            </div>
            <h2 className="font-barlow font-black text-[#111] text-4xl lg:text-5xl leading-tight mb-8">
              From Europe to the Middle East.
            </h2>
            <div className="space-y-5 text-[#6b6b6b] leading-relaxed">
              <p>
                Founded in 2008, Diamond Edge Cutting LLC was built on a foundation of technical
                expertise, integrity, and a commitment to excellence. With roots in the European
                demolition industry and expansion into the rapidly growing Middle East market, we
                recognised the demand for safer, smarter, and more specialised demolition solutions.
              </p>
              <p>
                Over the years, we have grown into a trusted partner for contractors, developers, and
                consultants by consistently delivering high-performance results in complex and
                demanding environments.
              </p>
              <p>
                Our journey is defined by continuous improvement, investment in advanced equipment,
                and a strong focus on safety and compliance. Today, we operate the largest robotic
                demolition fleet in the GCC and hold a Guinness World Record for specialist
                demolition performance.
              </p>
            </div>
          </div>
          <div className="bg-[#f5f5f5] rounded-lg p-10 space-y-8">
            <div className="border-b border-black/10 pb-8">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 bg-[#CC1C1C] rotate-45" />
                <span className="text-[#CC1C1C] text-xs uppercase tracking-widest font-semibold">Our Mission</span>
              </div>
              <p className="text-[#111] font-medium leading-relaxed">
                To deliver innovative, safe, and efficient demolition solutions that exceed client
                expectations while maintaining the highest standards of quality, professionalism, and
                environmental responsibility.
              </p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 bg-[#CC1C1C] rotate-45" />
                <span className="text-[#CC1C1C] text-xs uppercase tracking-widest font-semibold">Our Vision</span>
              </div>
              <p className="text-[#111] font-medium leading-relaxed">
                To be recognised as the leading specialist demolition contractor in the region, setting
                industry benchmarks for safety, innovation, and operational excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Commitments */}
      <section className="bg-[#f5f5f5] diamond-pattern-light py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-2 mb-10">
            <div className="w-2 h-2 bg-[#CC1C1C] rotate-45" />
            <span className="text-[#CC1C1C] text-xs uppercase tracking-widest font-semibold">Our Commitments</span>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Zero-harm safety culture on every site",
              "On time and within budget delivery",
              "Advanced technology and skilled personnel",
              "Long-term client relationships built on trust",
            ].map((c, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="w-2 h-2 bg-[#CC1C1C] rotate-45 flex-shrink-0 mt-1.5" />
                <p className="text-[#111] font-medium text-sm leading-relaxed">{c}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-[#CC1C1C] rotate-45" />
            <span className="text-[#CC1C1C] text-xs uppercase tracking-widest font-semibold">Our Team</span>
          </div>
          <h2 className="font-barlow font-black text-[#111] text-4xl lg:text-5xl mb-16 leading-tight">
            The people behind
            <br />
            every safe project.
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div
                key={i}
                className="border border-black/10 rounded-lg p-8 hover:border-[#CC1C1C]/40 transition-colors"
              >
                <div className="w-16 h-16 bg-[#CC1C1C]/10 rounded-lg flex items-center justify-center mb-5">
                  <div className="w-8 h-8 bg-[#CC1C1C] rotate-45 flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rotate-45" />
                  </div>
                </div>
                <h3 className="font-barlow font-700 text-[#111] text-xl mb-1">
                  {member.name}
                </h3>
                <p className="text-[#6b6b6b] text-sm">{member.role}</p>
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

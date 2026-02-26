import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Phone, Mail, MapPin } from "lucide-react";

const offices = [
  {
    city: "Dubai",
    country: "UAE",
    address: "Plot 597-604 DIP 2, Dubai, UAE",
    phone: "+971 4 370 6434",
    email: "info@diamondedgecutting.com",
  },
  {
    city: "Abu Dhabi",
    country: "UAE",
    address: "Abu Dhabi, UAE",
    phone: "",
    email: "info@diamondedgecutting.com",
  },
];

export default function Contact() {
  return (
    <main>
      <Nav />

      {/* Hero */}
      <section className="bg-[#0D0D0D] diamond-pattern pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 bg-[#CC1C1C] rotate-45" />
            <span className="text-[#CC1C1C] text-xs uppercase tracking-widest font-semibold">Contact</span>
          </div>
          <h1
            className="font-barlow font-black text-white leading-tight"
            style={{ fontSize: "clamp(2.5rem, 7vw, 7rem)" }}
          >
            Let&rsquo;s talk about
            <br />
            <span className="text-[#CC1C1C]">your project.</span>
          </h1>
          <p className="text-white/50 mt-6 text-lg max-w-xl leading-relaxed">
            Tell us about the scope and we&rsquo;ll come back to you within 24 hours.
          </p>
        </div>
      </section>

      {/* Contact section */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="w-2 h-2 bg-[#CC1C1C] rotate-45" />
              <span className="text-[#CC1C1C] text-xs uppercase tracking-widest font-semibold">Request a Consultation</span>
            </div>
            <form
              action="mailto:info@diamondedgecutting.com"
              method="get"
              encType="text/plain"
              className="space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#6b6b6b] mb-2" htmlFor="name">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    className="w-full border border-black/15 rounded-lg px-4 py-3 text-[#111] placeholder:text-[#aaa] focus:outline-none focus:border-[#CC1C1C] transition-colors text-sm"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#6b6b6b] mb-2" htmlFor="company">
                    Company *
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    required
                    autoComplete="organization"
                    className="w-full border border-black/15 rounded-lg px-4 py-3 text-[#111] placeholder:text-[#aaa] focus:outline-none focus:border-[#CC1C1C] transition-colors text-sm"
                    placeholder="Company name"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#6b6b6b] mb-2" htmlFor="email">
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="w-full border border-black/15 rounded-lg px-4 py-3 text-[#111] placeholder:text-[#aaa] focus:outline-none focus:border-[#CC1C1C] transition-colors text-sm"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#6b6b6b] mb-2" htmlFor="phone">
                    Phone *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    className="w-full border border-black/15 rounded-lg px-4 py-3 text-[#111] placeholder:text-[#aaa] focus:outline-none focus:border-[#CC1C1C] transition-colors text-sm"
                    placeholder="+971 ..."
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-[#6b6b6b] mb-2" htmlFor="message">
                  Project Description
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="w-full border border-black/15 rounded-lg px-4 py-3 text-[#111] placeholder:text-[#aaa] focus:outline-none focus:border-[#CC1C1C] transition-colors text-sm resize-none"
                  placeholder="Brief description of the scope — location, type of work, timeline..."
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-[#CC1C1C] text-white font-semibold uppercase tracking-wider text-sm rounded-full hover:bg-[#a31515] transition-colors focus-visible:ring-2 focus-visible:ring-[#CC1C1C]"
              >
                Send Enquiry
              </button>
            </form>
          </div>

          {/* Office info */}
          <div className="space-y-8">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-2 h-2 bg-[#CC1C1C] rotate-45" />
              <span className="text-[#CC1C1C] text-xs uppercase tracking-widest font-semibold">Our Offices</span>
            </div>
            {offices.map((office, i) => (
              <div key={i} className="border border-black/10 rounded-lg p-8">
                <h3 className="font-barlow font-700 text-[#111] text-2xl mb-1">
                  {office.city}
                </h3>
                <p className="text-[#CC1C1C] text-xs uppercase tracking-widest mb-6">{office.country}</p>
                <ul className="space-y-4">
                  <li className="flex gap-4 items-start">
                    <MapPin size={16} className="text-[#CC1C1C] mt-0.5 flex-shrink-0" />
                    <span className="text-[#6b6b6b] text-sm">{office.address}</span>
                  </li>
                  {office.phone && (
                    <li className="flex gap-4 items-center">
                      <Phone size={16} className="text-[#CC1C1C] flex-shrink-0" />
                      <a href={`tel:${office.phone.replace(/\s/g, "")}`} className="text-[#6b6b6b] hover:text-[#CC1C1C] text-sm transition-colors">
                        {office.phone}
                      </a>
                    </li>
                  )}
                  <li className="flex gap-4 items-center">
                    <Mail size={16} className="text-[#CC1C1C] flex-shrink-0" />
                    <a href={`mailto:${office.email}`} className="text-[#6b6b6b] hover:text-[#CC1C1C] text-sm transition-colors">
                      {office.email}
                    </a>
                  </li>
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

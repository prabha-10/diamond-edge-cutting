import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0D0D0D] diamond-pattern border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-[#CC1C1C] rotate-45 flex items-center justify-center flex-shrink-0">
              <div className="w-3 h-3 bg-white rotate-45" />
            </div>
            <div>
              <div className="font-barlow font-800 text-white text-lg leading-none tracking-wide uppercase">
                Diamond Edge
              </div>
              <div className="text-[10px] text-white/40 tracking-widest uppercase">Cutting LLC</div>
            </div>
          </div>
          <p className="text-white/50 text-sm leading-relaxed">
            GCC&rsquo;s leading specialist demolition contractor. Safe. Precise. Uncompromising.
          </p>
          <div className="mt-6 flex gap-3">
            <span className="text-[10px] text-white/40 uppercase tracking-widest border border-white/20 px-3 py-1 rounded-full">ISO 9001</span>
            <span className="text-[10px] text-white/40 uppercase tracking-widest border border-white/20 px-3 py-1 rounded-full">ISO 14001</span>
            <span className="text-[10px] text-white/40 uppercase tracking-widest border border-white/20 px-3 py-1 rounded-full">ISO 45001</span>
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-barlow font-700 uppercase tracking-widest text-xs mb-6">Services</h4>
          <ul className="space-y-3">
            {["Robotic Demolition", "Controlled Demolition", "Saw Cutting & Drilling", "Strip Out / Shell & Core", "Equipment Rental"].map((s) => (
              <li key={s}>
                <Link href="/services" className="text-white/50 hover:text-white text-sm transition-colors">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-white font-barlow font-700 uppercase tracking-widest text-xs mb-6">Company</h4>
          <ul className="space-y-3">
            {[
              { href: "/about", label: "About Us" },
              { href: "/projects", label: "Projects" },
              { href: "/contact", label: "Contact" },
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-white/50 hover:text-white text-sm transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-barlow font-700 uppercase tracking-widest text-xs mb-6">Contact</h4>
          <ul className="space-y-4">
            <li className="flex gap-3 items-start">
              <MapPin size={14} className="text-[#CC1C1C] mt-0.5 flex-shrink-0" />
              <span className="text-white/50 text-sm">Plot 597-604 DIP 2, Dubai, UAE</span>
            </li>
            <li className="flex gap-3 items-center">
              <Phone size={14} className="text-[#CC1C1C] flex-shrink-0" />
              <a href="tel:+97143706434" className="text-white/50 hover:text-white text-sm transition-colors">
                +971 4 370 6434
              </a>
            </li>
            <li className="flex gap-3 items-center">
              <Mail size={14} className="text-[#CC1C1C] flex-shrink-0" />
              <a href="mailto:info@diamondedgecutting.com" className="text-white/50 hover:text-white text-sm transition-colors">
                info@diamondedgecutting.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-white/30 text-xs">
          &copy; {new Date().getFullYear()} Diamond Edge Cutting LLC. All rights reserved.
        </p>
        <p className="text-white/30 text-xs uppercase tracking-widest">Dubai &bull; Abu Dhabi &bull; GCC</p>
      </div>
    </footer>
  );
}

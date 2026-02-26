import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Overview } from "@/components/sections/Overview";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Clients } from "@/components/sections/Clients";
import { Certifications } from "@/components/sections/Certifications";
import { CTABanner } from "@/components/sections/CTABanner";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Stats />
      <Overview />
      <Services />
      <Projects />
      <Clients />
      <Certifications />
      <CTABanner />
      <Footer />
    </main>
  );
}

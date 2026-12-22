import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Agents } from "@/components/sections/agents";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { FeaturedProject } from "@/components/sections/featured-project";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import { ui } from "@/lib/content";

export default function Home() {
  return (
    <>
      <a href="#contenido" className="skip-link">
        {ui.skipToContent}
      </a>
      <SiteHeader />
      <main id="contenido">
        <Hero />
        <FeaturedProject />
        <Agents />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}

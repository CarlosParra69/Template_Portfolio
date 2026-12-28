import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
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
        <Services />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}

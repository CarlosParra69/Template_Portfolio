import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { PlacementDemo } from "@/components/demo/placement-demo";
import { SectionTitle } from "@/components/ui/section-title";
import { projects, ui } from "@/lib/content";

const { placementTest, foundation, hiring } = projects;

/** Captura de la primera pantalla de un proyecto. */
function Capture({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1440}
      height={760}
      sizes="(min-width: 64rem) 640px, 100vw"
      className="h-auto w-full rounded-2xl border border-paper/15 shadow-2xl shadow-red/20"
    />
  );
}

function LiveLink({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="btn btn-primary mt-6">
      {ui.liveDemo}
      <ExternalLink aria-hidden="true" className="size-4" />
    </a>
  );
}

export function Projects() {
  return (
    <section id="proyectos" aria-labelledby="titulo-proyectos" className="shell section">
      <SectionTitle id="titulo-proyectos" text={ui.projectsTitle} />
      <p className="lead">{ui.projectsIntro}</p>

      <article id="placement-test" aria-labelledby="titulo-placement" className="mt-16">
        <h3 id="titulo-placement" className="project-title">
          {placementTest.title}
        </h3>
        <p className="project-figure">{placementTest.figure}</p>
        <p className="lead">{placementTest.summary}</p>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {placementTest.features.map((feature) => (
            <li key={feature} className="bullet">
              {feature}
            </li>
          ))}
        </ul>
        <LiveLink href={placementTest.liveUrl} />
        <PlacementDemo />
      </article>

      <article aria-labelledby="titulo-foundation" className="mt-20 grid items-center gap-8 lg:grid-cols-[5fr_6fr]">
        <div>
          <h3 id="titulo-foundation" className="project-title">
            {foundation.title}
          </h3>
          <p className="lead">{foundation.summary}</p>
          <LiveLink href={foundation.liveUrl} />
        </div>
        <Capture src={foundation.image} alt={foundation.imageAlt} />
      </article>

      <article aria-labelledby="titulo-contratacion" className="mt-20 grid items-center gap-8 lg:grid-cols-[5fr_6fr]">
        <div>
          <h3 id="titulo-contratacion" className="project-title">
            {hiring.title}
          </h3>
          <p className="lead">{hiring.summary}</p>
          <LiveLink href={hiring.liveUrl} />
        </div>
        <Capture src={hiring.image} alt={hiring.imageAlt} />
      </article>
    </section>
  );
}

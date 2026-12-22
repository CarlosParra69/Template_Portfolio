import { SectionTitle } from "@/components/ui/section-title";
import { CommitDonut } from "@/components/charts/commit-donut";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { GalleryControls } from "@/components/sections/gallery-controls";
import { BrandIcon } from "@/components/ui/brand-icon";
import { placementTest, ui } from "@/lib/content";

export function FeaturedProject() {
  return (
    <section id="placement-test" aria-labelledby="titulo-proyecto" className="shell section">
      <SectionTitle id="titulo-proyecto" text={placementTest.title} />
      <p className="lead">{placementTest.summary}</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <a href={placementTest.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
          {ui.liveDemo}
          <ExternalLink aria-hidden="true" className="size-4" />
        </a>
        <a href={placementTest.modelRepoUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
          <BrandIcon slug="github" className="size-4" />
          {ui.modelRepo}
        </a>
      </div>

      {/* El marco posiciona las flechas, que el navegador genera junto a la lista. */}
      <div className="gallery-frame mt-12">
        <GalleryControls />
        <ul
          data-scroller
          data-prev={ui.galleryPrev}
          data-next={ui.galleryNext}
          className="gallery"
          aria-label={ui.galleryLabel}
        >
          {placementTest.shots.map((shot) => (
            <li key={shot.src} data-label={shot.alt}>
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                sizes="(min-width: 1024px) 780px, 88vw"
                className="h-full w-full object-cover object-top"
              />
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        <div>
          <h3 className="subtitle">{ui.contributionsTitle}</h3>
          <ul className="mt-5 space-y-3">
            {placementTest.contributions.map((item) => (
              <li key={item} className="bullet">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="subtitle">{ui.gradingTitle}</h3>
          <p className="mt-3 text-muted">{ui.gradingIntro}</p>
          <ul className="mt-6 space-y-4">
            {placementTest.criteria.map((criterion) => (
              <li key={criterion.name} className="meter">
                <p className="flex justify-between gap-4 text-sm">
                  <span>{criterion.name}</span>
                  <span className="tabular-nums text-muted">{criterion.weight} %</span>
                </p>
                <div aria-hidden="true" className="meter-track">
                  <div style={{ width: `${criterion.weight}%` }} />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted">
            {ui.levelsLabel}: {placementTest.levels.join(", ")}
          </p>
        </div>
      </div>

      <CommitDonut />
    </section>
  );
}

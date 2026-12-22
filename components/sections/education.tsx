import { SectionTitle } from "@/components/ui/section-title";
import { FileText } from "lucide-react";
import Image from "next/image";
import { BrandIcon } from "@/components/ui/brand-icon";
import { education, profile, sgdis, ui } from "@/lib/content";

export function Education() {
  return (
    <section id="formacion" aria-labelledby="titulo-formacion" className="shell section">
      <SectionTitle id="titulo-formacion" text={ui.educationTitle} />
      <div className="mt-10 grid gap-12 md:grid-cols-[minmax(0,19rem)_1fr]">
        <a href={profile.diplomaPath} target="_blank" rel="noreferrer" className="diploma">
          <Image src={profile.diplomaPreview} alt={ui.diplomaAlt} width={709} height={1100} sizes="304px" />
        </a>
        <div>
          <h3 className="display text-3xl font-bold text-balance">{education.title}</h3>
          <p className="mt-2 text-muted">{education.school}</p>
          <p className="text-muted">{education.date}</p>
          <a href={profile.diplomaPath} target="_blank" rel="noreferrer" className="btn btn-ghost mt-5">
            <FileText aria-hidden="true" className="size-4" />
            {ui.diplomaLink}
          </a>

          <h3 className="subtitle mt-12">{sgdis.name}</h3>
          <p className="mt-3 max-w-[62ch]">{sgdis.summary}</p>
          <p className="mt-6 font-semibold">{ui.teamTitle}</p>
          <ul className="mt-2 grid gap-x-8 gap-y-1 sm:grid-cols-2">
            {sgdis.team.map((member) => (
              <li key={member.name}>
                {member.name} <span className="text-muted">({member.role})</span>
              </li>
            ))}
          </ul>
          <a href={sgdis.repoUrl} target="_blank" rel="noreferrer" className="btn btn-ghost mt-6">
            <BrandIcon slug="github" className="size-4" />
            {ui.repoLink}
          </a>
        </div>
      </div>
    </section>
  );
}

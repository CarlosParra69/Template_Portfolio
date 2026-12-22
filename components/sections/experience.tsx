import { SectionTitle } from "@/components/ui/section-title";
import { experience, ui } from "@/lib/content";

export function Experience() {
  return (
    <section id="experiencia" aria-labelledby="titulo-experiencia" className="shell section">
      <SectionTitle id="titulo-experiencia" text={ui.experienceTitle} />
      <div className="mt-10 grid gap-10 lg:grid-cols-[4fr_7fr]">
        <div>
          <h3 className="display text-3xl font-bold">{experience.company}</h3>
          <p className="mt-1 text-muted">{experience.period}</p>
          <ol className="timeline mt-8">
            {experience.roles.map((role) => (
              <li key={role.title}>
                <p className="font-semibold">{role.title}</p>
                <p className="text-sm text-muted">{role.period}</p>
              </li>
            ))}
          </ol>
        </div>
        <ul className="space-y-4">
          {experience.bullets.map((bullet) => (
            <li key={bullet} className="bullet max-w-[68ch]">
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

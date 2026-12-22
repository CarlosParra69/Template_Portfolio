import { SectionTitle } from "@/components/ui/section-title";
import { BrandIcon } from "@/components/ui/brand-icon";
import { languages, skillGroups, ui } from "@/lib/content";

export function Skills() {
  return (
    <section id="habilidades" aria-labelledby="titulo-habilidades" className="shell section">
      <SectionTitle id="titulo-habilidades" text={ui.skillsTitle} />
      <div className="mt-10">
        {skillGroups.map((group) => (
          <div key={group.group} className="skill-row">
            <h3 className="text-muted">{group.group}</h3>
            <ul className="flex flex-wrap gap-x-7 gap-y-4">
              {group.items.map((item) => (
                <li key={item.name} className="flex items-center gap-2.5 text-lg">
                  <BrandIcon slug={item.icon} className="size-5 text-rose" />
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="skill-row">
          <h3 className="text-muted">{ui.languagesTitle}</h3>
          <ul className="space-y-2">
            {languages.map((language) => (
              <li key={language.name}>
                <span className="font-semibold">{language.name}:</span> {language.level}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

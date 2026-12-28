import { Bot, Globe, MousePointerClick, Plug, ServerCog, Workflow } from "lucide-react";
import { SectionTitle } from "@/components/ui/section-title";
import { services, ui } from "@/lib/content";

const icons = { ai: Bot, tasks: Workflow, web: Globe, process: MousePointerClick, links: Plug, deploy: ServerCog };

export function Services() {
  return (
    <section id="soluciones" aria-labelledby="titulo-soluciones" className="shell section">
      <SectionTitle id="titulo-soluciones" text={ui.servicesTitle} />
      <p className="lead">{ui.servicesIntro}</p>
      <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = icons[service.id];
          return (
            <li key={service.id} className="card">
              <Icon aria-hidden="true" className="size-6 text-rose" />
              <h3 className="mt-4 text-lg font-bold">{service.name}</h3>
              <p className="mt-2 text-muted">{service.detail}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

import { SectionTitle } from "@/components/ui/section-title";
import { GlassPanel } from "@/components/ui/glass-panel";
import { HowItWorks } from "@/components/ui/how-it-works";
import { agentRules, ui, verificationSteps } from "@/lib/content";
import { techniqueIds } from "@/lib/techniques";

export function Agents() {
  return (
    <section id="agentes" aria-labelledby="titulo-agentes" className="shell section">
      <SectionTitle id="titulo-agentes" text={ui.agentsTitle} />
      <p className="lead">{ui.agentsIntro}</p>
      <div className="mt-12 grid items-start gap-12 lg:grid-cols-[6fr_5fr]">
        <GlassPanel as="figure" aria-labelledby="archivo-reglas" className="rules-file">
          <figcaption id="archivo-reglas">{ui.agentRulesFile}</figcaption>
          <ul>
            {agentRules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </GlassPanel>
        <div>
          <h3 className="subtitle">{ui.verificationTitle}</h3>
          <ol className="steps mt-6">
            {verificationSteps.map((step) => (
              <li key={step.title}>
                <p className="font-semibold">{step.title}</p>
                <p className="mt-1 text-muted">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <p className="mt-12 text-muted">
        {ui.builtWithNote} {ui.techniquesIntro}
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {techniqueIds.map((id) => (
          <li key={id}>
            <HowItWorks id={id} showName />
          </li>
        ))}
      </ul>
    </section>
  );
}

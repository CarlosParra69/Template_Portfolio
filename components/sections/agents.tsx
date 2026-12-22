import { agentRules, ui, verificationSteps } from "@/lib/content";

export function Agents() {
  return (
    <section id="agentes" aria-labelledby="titulo-agentes" className="shell section">
      <h2 id="titulo-agentes" className="title">
        {ui.agentsTitle}
      </h2>
      <p className="lead">{ui.agentsIntro}</p>
      <div className="mt-12 grid gap-12 lg:grid-cols-[6fr_5fr]">
        <ol className="space-y-3">
          {agentRules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ol>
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
      <p className="mt-10 text-muted">{ui.builtWithNote}</p>
    </section>
  );
}

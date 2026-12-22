"use client";

import { Code, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import { ui } from "@/lib/content";
import { dedent, techniques, type Support, type TechniqueId } from "@/lib/techniques";

const supportText: Record<Support, string> = { sí: ui.supportYes, parcial: ui.supportPartial, no: ui.supportNo };

/** Botón que abre la ficha técnica de un efecto en un diálogo nativo. */
export function HowItWorks({ id, showName = false }: { id: TechniqueId; showName?: boolean }) {
  const technique = techniques[id];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [support, setSupport] = useState<Support>();

  const open = () => {
    setSupport(technique.support());
    dialogRef.current!.showModal();
  };

  return (
    <>
      <button
        type="button"
        className="how-button"
        aria-haspopup="dialog"
        aria-label={showName ? undefined : `${ui.howItWorks} ${technique.name}`}
        onClick={open}
      >
        <Code aria-hidden="true" className="size-4 text-rose" />
        {showName ? technique.name : ui.howItWorks}
      </button>
      {/* Un clic fuera del contenido llega al propio diálogo y lo cierra. */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="glass glass-strong technique-dialog"
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      >
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <h2 id={titleId} className="subtitle">
              {technique.name}
            </h2>
            <form method="dialog">
              <button className="icon-btn" aria-label={ui.close}>
                <X aria-hidden="true" className="size-4" />
              </button>
            </form>
          </div>
          <p className="mt-3">{technique.how}</p>
          <p className="mt-5 text-sm wrap-anywhere text-muted">
            {ui.techniqueCode}: {technique.source}
          </p>
          <pre className="code-block" tabIndex={0}>
            <code>{dedent(technique.code)}</code>
          </pre>
          <p className="mt-4 text-sm font-semibold">
            {ui.techniqueSupport}: {support && supportText[support]}
          </p>
        </div>
      </dialog>
    </>
  );
}

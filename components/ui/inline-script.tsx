"use client";

// React avisa si tiene que crear un <script> en el cliente, así que ahí sale como texto.
// En el servidor sale ejecutable y corre antes del primer pintado.
// Guía de Next: preventing-flash-before-hydration.
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export type DeviceKind = "móvil" | "tablet" | "PC";

/** El puntero distingue PC de táctil; el lado corto de la pantalla, móvil de tablet. */
export function detectDevice({ coarsePointer, shortSide }: { coarsePointer: boolean; shortSide: number }): DeviceKind {
  if (!coarsePointer) return "PC";
  return shortSide < 600 ? "móvil" : "tablet";
}

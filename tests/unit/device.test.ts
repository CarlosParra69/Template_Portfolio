import { expect, test } from "vitest";
import { detectDevice } from "@/lib/device";

test.each([
  [390, "móvil"],
  [599, "móvil"],
  [600, "tablet"],
  [820, "tablet"],
])("táctil con lado corto de %i px es %s", (shortSide, kind) => {
  expect(detectDevice({ coarsePointer: true, shortSide })).toBe(kind);
});

test("con puntero fino es PC aunque la pantalla sea angosta", () => {
  expect(detectDevice({ coarsePointer: false, shortSide: 390 })).toBe("PC");
});

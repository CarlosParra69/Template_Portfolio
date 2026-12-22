import { expect, test } from "vitest";
import { share } from "@/lib/commits";
import { placementTest } from "@/lib/content";

test.each([
  [72, 51, [59, 41]],
  [33, 30, [52, 48]],
  [0, 0, [0, 0]],
])("share(%i, %i) reparte 100 por resto mayor", (a, b, expected) => {
  expect(share(a, b)).toEqual(expected);
});

test("los pesos de los criterios suman 100", () => {
  expect(placementTest.criteria.reduce((sum, criterion) => sum + criterion.weight, 0)).toBe(100);
});

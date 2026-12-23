import { expect, test } from "vitest";
import { placementTest } from "@/lib/content";

test("los pesos de los criterios suman 100", () => {
  expect(placementTest.criteria.reduce((sum, criterion) => sum + criterion.weight, 0)).toBe(100);
});

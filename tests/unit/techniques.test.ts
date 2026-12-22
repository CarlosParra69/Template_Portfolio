import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { dedent, techniques } from "@/lib/techniques";

// Si el código cambia y la ficha no, la ficha miente: esta prueba lo impide.
test.each(Object.entries(techniques))("el fragmento de %s está literal en su archivo", (_id, technique) => {
  const source = readFileSync(technique.source, "utf8").replaceAll("\r\n", "\n");
  expect(source).toContain(technique.code);
});

test("dedent quita la sangría común", () => {
  expect(dedent("    a\n      b")).toBe("a\n  b");
});

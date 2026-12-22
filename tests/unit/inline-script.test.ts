import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";
import { InlineScript } from "@/components/ui/inline-script";

afterEach(() => vi.unstubAllGlobals());

const render = () => renderToStaticMarkup(createElement(InlineScript, { html: "x()" }));

test("desde el servidor el script sale ejecutable", () => {
  expect(render()).toContain('type="text/javascript"');
});

test("en el cliente sale como texto, para que React no avise", () => {
  vi.stubGlobal("window", {});
  expect(render()).toContain('type="text/plain"');
});

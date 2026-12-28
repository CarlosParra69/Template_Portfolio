import { describe, expect, test } from "vitest";
import { profile, services } from "@/lib/content";
import { COMMANDS, runCommand } from "@/lib/terminal";

const ctx = { device: "PC" } as const;
const text = (raw: string) => runCommand(raw, ctx).lines.join("\n");

describe("runCommand", () => {
  test("ignora mayúsculas y espacios", () => {
    const output = text("  WHOAMI ");
    expect(output).toContain(profile.name);
    expect(output).toContain(profile.headline);
    expect(output).toContain("PC");
  });

  test("sin texto no responde ni hace nada", () => {
    expect(runCommand("", ctx)).toEqual({ lines: [] });
  });

  test("un comando desconocido responde con amabilidad", () => {
    expect(text("sudo rm -rf /")).toContain("comando no encontrado");
  });

  test("un texto enorme no produce líneas largas", () => {
    const { lines } = runCommand("x".repeat(500), ctx);
    expect(lines.length).toBeGreaterThan(0);
    expect(Math.max(...lines.map((line) => line.length))).toBeLessThanOrEqual(80);
  });

  test("soluciones lista en qué puede ayudar", () => {
    for (const service of services) expect(text("soluciones")).toContain(service.name);
  });

  test("contacto da correo y WhatsApp", () => {
    expect(text("contacto")).toContain(profile.email);
    expect(text("contacto")).toContain(profile.phone);
  });

  test("cv descarga, proyectos y experiencia desplazan, clear limpia", () => {
    expect(runCommand("cv", ctx).action).toEqual({ type: "download", href: profile.cvPath });
    expect(runCommand("proyectos", ctx).action).toEqual({ type: "scroll", target: "#proyectos" });
    expect(runCommand("experiencia", ctx).action).toEqual({ type: "scroll", target: "#experiencia" });
    expect(runCommand("clear", ctx).action).toEqual({ type: "clear" });
  });

  test("help nombra todos los comandos", () => {
    const output = text("help");
    for (const command of COMMANDS) expect(output).toContain(command);
  });
});

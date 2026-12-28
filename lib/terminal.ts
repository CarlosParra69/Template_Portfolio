import { experience, profile, projects, services, ui } from "@/lib/content";
import type { DeviceKind } from "@/lib/device";

export type TerminalAction = { type: "scroll"; target: string } | { type: "download"; href: string } | { type: "clear" };
export const COMMANDS = ["help", "whoami", "proyectos", "experiencia", "soluciones", "cv", "contacto", "clear"] as const;

type Command = (typeof COMMANDS)[number];
type Result = { lines: string[]; action?: TerminalAction };

const help: Record<Command, string> = {
  help: ui.terminalHelpHelp,
  whoami: ui.terminalHelpWhoami,
  proyectos: ui.terminalHelpProyectos,
  experiencia: ui.terminalHelpExperiencia,
  soluciones: ui.terminalHelpSoluciones,
  cv: ui.terminalHelpCv,
  contacto: ui.terminalHelpContacto,
  clear: ui.terminalHelpClear,
};

const commands: Record<Command, (device: DeviceKind) => Result> = {
  help: () => ({ lines: [ui.terminalHelpIntro, ...COMMANDS.map((name) => `  ${name.padEnd(12)} ${help[name]}`)] }),
  whoami: (device) => ({
    lines: [profile.name, profile.headline, profile.location, `${ui.terminalDevice}: ${device}`],
  }),
  proyectos: () => ({
    lines: [...Object.values(projects).map((project) => `- ${project.title}`), ui.terminalGoingProjects],
    action: { type: "scroll", target: "#proyectos" },
  }),
  experiencia: () => ({
    lines: [
      `${experience.company}, ${experience.period}`,
      ...experience.roles.map((role) => `- ${role.title}`),
      ui.terminalGoingExperience,
    ],
    action: { type: "scroll", target: "#experiencia" },
  }),
  soluciones: () => ({ lines: services.map((service) => `- ${service.name}`) }),
  cv: () => ({ lines: [ui.terminalDownloadingCv], action: { type: "download", href: profile.cvPath } }),
  contacto: () => ({
    lines: [profile.email, `WhatsApp: ${profile.phone}`, profile.linkedinUrl, ...profile.githubUrls],
  }),
  clear: () => ({ lines: [], action: { type: "clear" } }),
};

const isCommand = (name: string): name is Command => (COMMANDS as readonly string[]).includes(name);

export function runCommand(raw: string, { device }: { device: DeviceKind }): Result {
  const [name] = raw.trim().toLowerCase().split(/\s+/);
  if (!name) return { lines: [] };
  if (isCommand(name)) return commands[name](device);
  // Un texto enorme se recorta para no romper el diseño.
  const shown = name.length > 32 ? `${name.slice(0, 32)}…` : name;
  return { lines: [`${shown}: ${ui.terminalNotFound}`, ui.terminalTryHelp] };
}

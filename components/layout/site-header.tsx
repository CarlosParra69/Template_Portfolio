import { Download } from "lucide-react";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { GlassPanel } from "@/components/ui/glass-panel";
import { profile, ui } from "@/lib/content";

const navigation = [
  { href: "#placement-test", label: ui.navProject },
  { href: "#agentes", label: ui.navAgents },
  { href: "#experiencia", label: ui.navExperience },
  { href: "#habilidades", label: ui.navSkills },
  { href: "#formacion", label: ui.navEducation },
  { href: "#contacto", label: ui.navContact },
];

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3">
      <GlassPanel className="glass-strong mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-full! pr-2 pl-5">
        <a href="#inicio" className="display text-lg font-bold">
          {profile.name}
        </a>
        <nav aria-label={ui.navLabel} className="hidden lg:block">
          <ul className="flex gap-1 text-sm text-paper/80">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="rounded-full px-3 py-2 hover:bg-paper/10 hover:text-paper">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href={profile.cvPath} download className="btn btn-primary btn-small max-sm:hidden">
            <Download aria-hidden="true" className="size-4" />
            {ui.downloadCv}
          </a>
          <ThemeToggle />
          <MobileMenu items={navigation} label={ui.menu} />
        </div>
      </GlassPanel>
    </header>
  );
}

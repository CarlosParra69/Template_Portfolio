import { profile, ui } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="shell border-t border-white/10 py-10 text-sm text-muted">
      <p>
        {profile.name}. {ui.footerRights}, 2026.
      </p>
    </footer>
  );
}

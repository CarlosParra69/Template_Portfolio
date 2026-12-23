import { profile } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="shell border-t border-paper/10 py-10 text-sm text-muted">
      <p>
        {profile.name}, 2026.
      </p>
    </footer>
  );
}

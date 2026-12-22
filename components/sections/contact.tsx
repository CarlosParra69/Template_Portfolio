import { SectionTitle } from "@/components/ui/section-title";
import { Link2, Mail } from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { profile, ui } from "@/lib/content";

export function Contact() {
  // El correo solo puede partirse antes de la @, nunca dentro del dominio.
  const [mailbox, domain] = profile.email.split("@");
  return (
    <section id="contacto" aria-labelledby="titulo-contacto" className="shell section">
      <SectionTitle id="titulo-contacto" text={ui.contactTitle} className="display text-[clamp(3.5rem,11vw,8rem)] leading-none font-extrabold" />
      <p className="lead">{ui.contactIntro}</p>
      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <li>
          <a href={profile.whatsappUrl} target="_blank" rel="noreferrer" className="contact-link">
            <BrandIcon slug="whatsapp" className="size-5" />
            <span>
              <span className="block font-semibold">{ui.whatsapp}</span>
              <span className="text-muted">{profile.phone}</span>
            </span>
          </a>
        </li>
        <li>
          <a href={`mailto:${profile.email}`} className="contact-link">
            <Mail aria-hidden="true" className="size-5" />
            <span className="min-w-0">
              <span className="block font-semibold">{ui.email}</span>
              <span className="block wrap-anywhere text-muted">
                {mailbox}
                <wbr />
                {`@${domain}`}
              </span>
            </span>
          </a>
        </li>
        <li>
          <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="contact-link">
            <Link2 aria-hidden="true" className="size-5" />
            <span>
              <span className="block font-semibold">{ui.linkedin}</span>
              <span className="text-muted">{profile.name}</span>
            </span>
          </a>
        </li>
        {profile.githubUrls.map((url) => (
          <li key={url}>
            <a href={url} target="_blank" rel="noreferrer" className="contact-link">
              <BrandIcon slug="github" className="size-5" />
              <span className="min-w-0">
                <span className="block font-semibold">{ui.github}</span>
                <span className="block break-all text-muted">{url.split("/").pop()}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

import { NameTitle } from "@/components/ui/name-title";
import { Download, Mail } from "lucide-react";
import Image from "next/image";
import { Terminal } from "@/components/terminal/terminal";
import { BrandIcon } from "@/components/ui/brand-icon";
import { HowItWorks } from "@/components/ui/how-it-works";
import { TypingTitles } from "@/components/ui/typing-titles";
import { intro, profile, ui } from "@/lib/content";

export function Hero() {
  return (
    <section id="inicio" className="shell grid items-center gap-10 pt-24 pb-20 lg:min-h-svh lg:grid-cols-[7fr_5fr] lg:pt-28">
      <div>
        <div className="size-20 overflow-hidden rounded-full ring-2 ring-red ring-offset-4 ring-offset-ink md:size-28">
          <Image
            src={profile.photo}
            alt={ui.photoAlt}
            width={224}
            height={222}
            loading="eager"
            fetchPriority="high"
            sizes="140px"
            className="size-full translate-y-[5%] scale-125 object-cover"
          />
        </div>
        <NameTitle text={profile.name} className="display mt-6 text-[clamp(3.25rem,13vw,7.5rem)] leading-[0.88]" />
        <p className="sr-only">{profile.headline}</p>
        <TypingTitles titles={profile.titles} className="mt-5 text-[clamp(1rem,4.6vw,1.5rem)] leading-snug font-semibold whitespace-nowrap" />
        <p className="mt-4 max-w-xl text-pretty">{intro}</p>
        <p className="mt-2 max-w-md text-sm text-muted">{profile.location}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={profile.cvPath} download className="btn btn-primary">
            <Download aria-hidden="true" className="size-4" />
            {ui.downloadCv}
          </a>
          <a href={profile.whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
            <BrandIcon slug="whatsapp" className="size-4" />
            {ui.whatsapp}
          </a>
          <a href={`mailto:${profile.email}`} className="btn btn-ghost">
            <Mail aria-hidden="true" className="size-4" />
            {ui.email}
          </a>
        </div>
      </div>
      <div className="min-w-0">
        <Terminal />
        <div className="mt-3 flex justify-end">
          <HowItWorks id="terminal" />
        </div>
      </div>
    </section>
  );
}

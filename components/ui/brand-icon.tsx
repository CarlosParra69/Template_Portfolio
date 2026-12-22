import {
  siAntdesign,
  siClaude,
  siCloudflare,
  siCursor,
  siDatagrip,
  siDocker,
  siFastapi,
  siGit,
  siGithub,
  siGithubactions,
  siGmail,
  siGoogleappsscript,
  siGooglegemini,
  siJavascript,
  siLinux,
  siNestjs,
  siNginx,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPostman,
  siPython,
  siReact,
  siSpringboot,
  siTailwindcss,
  siTypeorm,
  siTypescript,
  siUbuntu,
  siVite,
  siWhatsapp,
  type SimpleIcon,
} from "simple-icons";

const icons: Record<string, SimpleIcon> = {
  antdesign: siAntdesign,
  claude: siClaude,
  cloudflare: siCloudflare,
  cursor: siCursor,
  datagrip: siDatagrip,
  docker: siDocker,
  fastapi: siFastapi,
  git: siGit,
  github: siGithub,
  githubactions: siGithubactions,
  gmail: siGmail,
  googleappsscript: siGoogleappsscript,
  googlegemini: siGooglegemini,
  javascript: siJavascript,
  linux: siLinux,
  nestjs: siNestjs,
  nginx: siNginx,
  nodedotjs: siNodedotjs,
  openjdk: siOpenjdk,
  postgresql: siPostgresql,
  postman: siPostman,
  python: siPython,
  react: siReact,
  springboot: siSpringboot,
  tailwindcss: siTailwindcss,
  typeorm: siTypeorm,
  typescript: siTypescript,
  ubuntu: siUbuntu,
  vite: siVite,
  whatsapp: siWhatsapp,
};

export function BrandIcon({ slug, className }: { slug?: string; className?: string }) {
  const icon = slug ? icons[slug] : undefined;
  if (!icon) return <span aria-hidden="true" className={`inline-block rounded-full bg-current opacity-50 ${className ?? ""} scale-[0.35]`} />;
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d={icon.path} />
    </svg>
  );
}

// Fuente única de textos y datos del portafolio.
// Los componentes no escriben texto visible: lo leen de aquí.

export const profile = {
  name: "Carlos Parra",
  headline: "Desarrollador Full Stack · Soluciones con IA y automatización para negocios",
  // Se teclean en la portada. Cada uno sale de trabajo hecho en Immiland o en proyectos propios.
  titles: [
    "Desarrollador Full Stack",
    "Soluciones con IA",
    "Automatización de tareas",
    "Soluciones para negocios",
    "Aplicaciones y páginas web",
    "Integración de herramientas",
    "AI Engineering",
    "AI Trainer",
  ],
  location: "Bogotá, Colombia. Trabajo desde casa, en remoto o híbrido.",
  email: "carlosalbertoparrabejarano@gmail.com",
  phone: "+57 311 238 9280",
  whatsappUrl: "https://wa.me/573112389280",
  linkedinUrl: "https://www.linkedin.com/in/carlos-parra-b6b960345/",
  githubUrls: ["https://github.com/CarlosParra26", "https://github.com/CarlosParra69"],
  photo: "/avatar/foto_carlos.jpeg",
  cvPath: "/pdfs/cv_carlos_parra.pdf",
  diplomaPath: "/pdfs/certificado_tecnologo.pdf",
  diplomaPreview: "/education/titulo-sena.png",
};

export const intro =
  "Hola, me llamo Carlos. Creo soluciones digitales para negocios: aplicaciones web, herramientas con inteligencia artificial y automatizaciones que hacen solas las tareas repetitivas.";

export const services = [
  { id: "ai", name: "Soluciones con IA", detail: "Herramientas que leen, califican y responden, para que el equipo dedique su tiempo a decidir." },
  { id: "tasks", name: "Automatización de tareas", detail: "Correos, hojas de cálculo, recordatorios y campañas que se ejecutan solos." },
  { id: "web", name: "Aplicaciones y páginas web", detail: "Desde una página de presentación hasta una plataforma completa, en celular y computador." },
  { id: "process", name: "Procesos en línea", detail: "Trámites como contratar un servicio o presentar un examen, paso a paso y fáciles de seguir." },
  { id: "links", name: "Integraciones", detail: "Conecto lo que el negocio ya usa: correo, chat, videollamadas, tableros y firma electrónica." },
  { id: "deploy", name: "Puesta en producción", detail: "Publico la solución en internet, la protejo y dejo copias de respaldo." },
] as const;

export const experience = {
  company: "Immiland Canada",
  period: "Enero 2026 – actualidad",
  roles: [
    { title: "Asistente de Desarrollo de Software", period: "Julio 2026 – actualidad" },
    { title: "Practicante de Tecnología, contrato de aprendizaje SENA", period: "Enero – julio 2026" },
  ],
  bullets: [
    "Ayudé a construir, junto con Nicolás, la plataforma gratuita de exámenes de inglés y francés de Planeta Immiland Education, probando funcionalidades y manejando errores.",
    "Desarrollé la inteligencia artificial que califica esos exámenes.",
    "Rediseñé el paso a paso con el que se contrata un trámite de visado canadiense.",
    "Conecté las herramientas de trabajo del equipo: correo, chat, videollamadas, tableros y firma electrónica.",
    "Automatizo tareas repetitivas: correos, hojas de seguimiento y campañas de ofertas educativas.",
    "Publico las aplicaciones en servidores, las protejo y hago copias de respaldo.",
  ],
};

/** Soluciones en las que Carlos ha trabajado y que hoy están en producción. */
export const projects = {
  placementTest: {
    title: "Placement Test de inglés y francés",
    figure: "2500+ usuarios",
    summary:
      "Examen de nivel gratuito para Planeta Immiland Education. Ayudé a construirlo junto con Nicolás, probando funcionalidades y manejando errores. Al terminar, cada persona recibe su nivel, un certificado y los cursos que le convienen.",
    features: [
      "Las preguntas se adaptan al nivel de cada persona.",
      "La inteligencia artificial califica las respuestas.",
      "Cámara, micrófono y pantalla cuidan que el resultado sea confiable.",
      "El certificado se comprueba con un código QR.",
    ],
    liveUrl: "https://app.planetaimmilandeducation.com",
  },
  foundation: {
    title: "Immiland Foundation",
    summary:
      "Sitio de la fundación para coordinar ayuda humanitaria: donaciones, voluntariado, misiones activas y cuentas a la vista de todos.",
    liveUrl: "https://immilandfoundation.com",
    image: "/projects/immiland-foundation.jpg",
    imageAlt: "Página de inicio de Immiland Foundation",
  },
  hiring: {
    title: "Contratación de visados canadienses",
    summary:
      "Rediseño de la aplicación con la que una persona contrata su trámite: pantallas más claras y un paso a paso fácil de seguir.",
    liveUrl: "https://flow.immiland.app/",
    image: "/projects/immiland-flow-inicio.jpg",
    imageAlt: "Página de inicio de la aplicación de contratación",
  },
};

export type DemoScene =
  | "requirements"
  | "identity"
  | "checks"
  | "fill"
  | "listening"
  | "speaking"
  | "grading"
  | "level"
  | "profile"
  | "path";

/** Guion de la demo animada del Placement Test. Preguntas y resultados inventados: no son del examen real. */
export const demo = {
  label: "Demo animada del Placement Test",
  description:
    "La demo recorre los requisitos, la selfie, la verificación de micrófono, pantalla y mirada, tres preguntas, la calificación con IA, el nivel certificado, el perfil por competencias y la ruta de aprendizaje.",
  note: "Recreación animada del flujo real. Las preguntas y los resultados son de ejemplo.",
  address: "app.planetaimmilandeducation.com",
  product: "Planeta Immiland Education",
  app: "Placement Test",
  student: "Estudiante de ejemplo",
  tabsLabel: "Parte de la demo",
  tabs: { exam: "Examen", results: "Resultados" },
  scenes: [
    { id: "requirements", tab: "exam", title: "Requisitos", ms: 4200 },
    { id: "identity", tab: "exam", title: "Selfie en vivo", ms: 4200 },
    { id: "checks", tab: "exam", title: "Verificación técnica", ms: 7000 },
    { id: "fill", tab: "exam", title: "Uso del idioma", ms: 4800 },
    { id: "listening", tab: "exam", title: "Comprensión oral", ms: 4800 },
    { id: "speaking", tab: "exam", title: "Expresión oral", ms: 6200 },
    { id: "grading", tab: "results", title: "Calificación con IA", ms: 4400 },
    { id: "level", tab: "results", title: "Nivel certificado", ms: 4800 },
    { id: "profile", tab: "results", title: "Perfil por competencias", ms: 4800 },
    { id: "path", tab: "results", title: "Ruta de aprendizaje", ms: 5600 },
  ] as { id: DemoScene; tab: "exam" | "results"; title: string; ms: number }[],
  requirements: {
    title: "Requisitos antes de comenzar",
    items: [
      "Examen cronometrado de unos 45 minutos.",
      "Micrófono y audífonos para escuchar y hablar.",
      "Cámara web para verificar identidad e integridad.",
      "Foto en vivo antes de empezar.",
    ],
    action: "Continuar",
  },
  identity: { title: "Selfie en vivo", hint: "Toma una foto clara de tu rostro.", action: "Capturar", done: "Selfie capturada" },
  checks: {
    title: "Verificación previa del examen",
    steps: ["Micrófono", "Pantalla", "Calibración", "Listo"],
    phrasePrompt: "Di esta frase",
    phrase: "Hello, I'm ready",
    screen: "Pantalla completa compartida",
    calibration: "Calibración de la mirada: mira cada esquina.",
  },
  exam: {
    live: "Examen en curso",
    question: "Pregunta",
    of: "de",
    total: 30,
    chips: ["Cámara", "Micro", "En línea"],
    sheet: "Hoja de respuestas",
    next: "Siguiente",
  },
  fill: {
    kind: "Rellenar espacios",
    prompt: "Choose the best option to fill in the blank.",
    before: "She",
    after: "in Toronto since 2021.",
    options: ["lives", "lived", "has lived", "is living"],
    answer: 2,
  },
  listening: {
    kind: "Comprensión oral",
    plays: "Reproducciones restantes: 1 de 2",
    question: "What time does the class start?",
    options: ["8:00", "9:30", "10:15", "11:00"],
    answer: 1,
  },
  speaking: {
    kind: "Expresión oral",
    question: "Tell us about your last weekend.",
    recording: "Grabando",
    transcript: "Last Saturday I visited my family and we cooked lunch together.",
  },
  grading: { criteria: ["Realización de la tarea", "Coherencia y cohesión", "Adecuación sociolingüística", "Rango léxico", "Morfosintaxis"], title: "La IA califica las respuestas abiertas", scores: [82, 74, 70, 77, 71], result: "Nivel estimado B1+" },
  level: {
    steps: ["Consentimiento", "Identidad", "Examen", "Resultados"],
    title: "Tu nivel certificado",
    value: "B1+",
    band: "Intermediate",
    scoreLabel: "Puntaje PIE",
    score: 74,
    action: "Descargar certificado PDF",
  },
  profile: {
    title: "Perfil por competencias",
    weakest: "Área a reforzar",
    skills: [
      { name: "Uso del idioma", score: 68 },
      { name: "Comprensión oral", score: 82 },
      { name: "Comprensión escrita", score: 90 },
      { name: "Expresión escrita", score: 57 },
      { name: "Expresión oral", score: 73 },
    ],
  },
  path: {
    title: "Equivalencia de marcos",
    rows: ["Puntaje PIE", "CEFR", "CLB"],
    bands: [
      { range: "0–30", cefr: "A1/A2", clb: "1–2" },
      { range: "31–50", cefr: "A2+", clb: "3–4" },
      { range: "51–70", cefr: "B1", clb: "5–6" },
      { range: "71–85", cefr: "B1+", clb: "7–8" },
      { range: "86–95", cefr: "B2", clb: "9–10" },
      { range: "96–100", cefr: "B2+", clb: "11–12" },
    ],
    current: 3,
    routeTitle: "Tu ruta de aprendizaje",
    courses: ["Intermedio B1+", "Intermedio e intermedio alto", "Intermedio a avanzado"],
    action: "Ver programa",
    certificate: "Certificado verificable por QR",
  },
};

export const skillGroups: { group: string; items: { name: string; icon?: string }[] }[] = [
  {
    group: "Frontend",
    items: [
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Vite", icon: "vite" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Ant Design", icon: "antdesign" },
      { name: "i18n" },
    ],
  },
  {
    group: "Backend y datos",
    items: [
      { name: "NestJS", icon: "nestjs" },
      { name: "Node.js", icon: "nodedotjs" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "TypeORM", icon: "typeorm" },
      { name: "Java", icon: "openjdk" },
      { name: "Spring Boot", icon: "springboot" },
      { name: "Python", icon: "python" },
      { name: "FastAPI", icon: "fastapi" },
    ],
  },
  {
    group: "DevOps y seguridad",
    items: [
      { name: "Docker", icon: "docker" },
      { name: "GitHub Actions", icon: "githubactions" },
      { name: "Nginx", icon: "nginx" },
      { name: "Ubuntu", icon: "ubuntu" },
      { name: "Cloudflare", icon: "cloudflare" },
      { name: "UFW" },
      { name: "fail2ban" },
      { name: "SSH" },
      { name: "SSL y DNS" },
    ],
  },
  {
    group: "Herramientas de IA",
    items: [
      { name: "Claude Code", icon: "claude" },
      { name: "Cursor", icon: "cursor" },
      { name: "Gemini", icon: "googlegemini" },
    ],
  },
  {
    group: "Automatización",
    items: [
      { name: "Google Apps Script", icon: "googleappsscript" },
      { name: "Cron" },
      { name: "Monday" },
      { name: "Gmail API", icon: "gmail" },
      { name: "Slack" },
    ],
  },
  {
    group: "Herramientas",
    items: [
      { name: "Git", icon: "git" },
      { name: "VS Code" },
      { name: "WSL", icon: "linux" },
      { name: "DataGrip", icon: "datagrip" },
      { name: "DBngin" },
      { name: "Postman", icon: "postman" },
    ],
  },
];

export const languages = [
  { name: "Español", level: "Nativo" },
  { name: "Inglés", level: "B1–B2 en lectura y escritura; conversación básica" },
];

export const education = {
  title: "Tecnólogo en Análisis y Desarrollo de Software",
  school: "Servicio Nacional de Aprendizaje, SENA",
  date: "14 de agosto de 2026",
};

export const sgdis = {
  name: "SGDIS, Sistema de Gestión de Inventarios SENA",
  summary:
    "Proyecto de grado para controlar los activos fijos del SENA, con web de escritorio y app móvil sobre Java 17, Spring Boot y PostgreSQL.",
  repoUrl: "https://github.com/Gabriel3555/SGDIS",
  team: [
    { name: "Carlos Parra", role: "Frontend de escritorio" },
    { name: "Cristian García", role: "Backend" },
    { name: "Gabriel Barrantes", role: "Backend" },
    { name: "Julián Chaparro", role: "Móvil" },
  ],
};

export const ui: Record<string, string> = {
  siteTitle: "Carlos Parra, desarrollador Full Stack",
  siteDescription:
    "Portafolio de Carlos Parra: aplicaciones web, soluciones con inteligencia artificial y automatización para negocios.",
  skipToContent: "Saltar al contenido",
  navLabel: "Secciones",
  menu: "Menú",
  navServices: "Soluciones",
  navProject: "Proyectos",
  navExperience: "Experiencia",
  navSkills: "Habilidades",
  navEducation: "Formación",
  navContact: "Contacto",
  downloadCv: "Descargar CV",
  whatsapp: "WhatsApp",
  email: "Correo",
  linkedin: "LinkedIn",
  github: "GitHub",
  photoAlt: "Foto de Carlos Parra",
  lightMode: "Modo claro",
  liveDemo: "Ver en producción",
  servicesTitle: "En qué te puedo ayudar",
  servicesIntro: "Trabajo en tres mundos que se cruzan: desarrollo de software, inteligencia artificial y automatización de negocios.",
  projectsTitle: "Soluciones reales en producción",
  projectsIntro: "Proyectos en los que he trabajado y que hoy usan personas reales.",
  experienceTitle: "Experiencia",
  skillsTitle: "Habilidades y herramientas",
  languagesTitle: "Idiomas",
  educationTitle: "Formación y proyecto de grado",
  diplomaAlt: "Título de Tecnólogo en Análisis y Desarrollo de Software expedido por el SENA",
  diplomaLink: "Ver el título en PDF",
  repoLink: "Ver repositorio",
  teamTitle: "Equipo de 4",
  contactTitle: "Hablemos",
  contactIntro: "¿Tienes una idea o una tarea que quieras automatizar? Escríbeme.",
  howItWorks: "¿Cómo está hecho?",
  close: "Cerrar",
  techniqueCode: "Código de este sitio",
  techniqueSupport: "En tu navegador",
  supportYes: "Funciona completo",
  supportPartial: "Funciona con respaldo",
  supportNo: "No disponible",
  terminalTitle: "carlos@portafolio",
  terminalInputLabel: "Escribe un comando",
  terminalPlaceholder: "Escribe help y pulsa Enter",
  terminalOutputLabel: "Salida de la terminal",
  terminalCommandsLabel: "Comandos",
  terminalDevice: "Dispositivo",
  terminalHelpIntro: "Comandos disponibles:",
  terminalHelpHelp: "muestra esta ayuda",
  terminalHelpWhoami: "quién soy",
  terminalHelpProyectos: "va a las soluciones en producción",
  terminalHelpExperiencia: "va a mi experiencia",
  terminalHelpSoluciones: "en qué te puedo ayudar",
  terminalHelpCv: "descarga mi CV",
  terminalHelpContacto: "cómo contactarme",
  terminalHelpClear: "limpia la pantalla",
  terminalNotFound: "comando no encontrado",
  terminalTryHelp: "Escribe help para ver los comandos.",
  terminalGoingProjects: "Abriendo los proyectos…",
  terminalGoingExperience: "Abriendo la experiencia…",
  terminalDownloadingCv: "Descargando el CV…",
};

export const techniqueTexts = {
  demo: {
    name: "Demo del Placement Test",
    how: "No es un video: es HTML y CSS. Cada escena es un componente cuyas animaciones arrancan al montarse, y un temporizador solo cambia de escena. Las preguntas y los resultados son de ejemplo.",
  },
  terminal: {
    name: "Terminal interactiva",
    how: "Los comandos son una función pura con pruebas unitarias; el componente solo dibuja la respuesta. Al cargar teclea whoami letra por letra.",
  },
};

// Fuente única de textos y datos del portafolio.
// Los componentes no escriben texto visible: lo leen de aquí.

export const profile = {
  name: "Carlos Parra",
  headline: "Desarrollador Full Stack · Programación agéntica y supervisión de agentes de IA",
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

export const experience = {
  company: "Immiland Canada",
  period: "Enero 2026 – actualidad",
  roles: [
    { title: "Asistente de Desarrollo de Software", period: "Julio 2026 – actualidad" },
    { title: "Practicante de Tecnología, contrato de aprendizaje SENA", period: "Enero – julio 2026" },
  ],
  bullets: [
    "Coautor, junto con Nicolás, de la plataforma gratuita de exámenes de inglés y francés de Planeta Immiland Education: examen adaptativo, proctoring, certificados PDF verificables por QR y rutas personalizadas.",
    "Desarrollé en Python (FastAPI, scikit-learn) el modelo de IA que califica en producción esos exámenes.",
    "Rediseñé la interfaz y el flujo multipaso de una aplicación de contratación (React, TypeScript).",
    "Backend con NestJS y PostgreSQL: autenticación y permisos, tiempo real con WebSockets y automatizaciones.",
    "Integraciones con Slack, Gmail API, Google Meet, Monday y firma electrónica.",
    "DevOps y seguridad: Docker, GitHub Actions, Nginx, VPS Ubuntu (UFW, fail2ban, SSH con llave, acceso por IP autorizada), Cloudflare, SSL, DNS y backups.",
    "Automatizaciones con Google Apps Script: plantillas de correo, hojas de cálculo tipo CRM, tareas programadas y campañas de ofertas educativas.",
  ],
};

export const placementTest = {
  title: "Placement Test de inglés y francés",
  summary:
    "Examen gratuito, en producción, para Planeta Immiland Education. Al terminar, cada persona recibe su nivel en CEFR y CLB, un certificado PDF verificable por QR y una ruta de aprendizaje.",
  liveUrl: "https://app.planetaimmilandeducation.com",
  modelRepoUrl: "https://github.com/CarlosParra26/pie-ai-prediction-model",
  contributions: [
    "Motor adaptativo que ajusta las preguntas al nivel de quien responde.",
    "Proctoring: cámara, micrófono, pantalla compartida e infracciones.",
    "Temporizador con pausa y reanudación sincronizadas con el servidor.",
    "Certificados PDF con verificación pública por QR.",
    "Rutas y ofertas personalizadas según el resultado.",
    "Recuperación de contraseña, correos automáticos e idiomas.",
    "Reconocimiento de voz y compatibilidad con Safari.",
    "Modelo de IA en Python que califica las respuestas abiertas.",
  ],
  criteria: [
    { name: "Realización de la tarea", weight: 25 },
    { name: "Coherencia y cohesión", weight: 20 },
    { name: "Adecuación sociolingüística", weight: 15 },
    { name: "Rango léxico", weight: 20 },
    { name: "Morfosintaxis", weight: 20 },
  ],
  levels: ["A1", "A1+", "A2", "A2+", "B1", "B1+", "B2", "B2+"],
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
  grading: { title: "La IA califica las respuestas abiertas", scores: [82, 74, 70, 77, 71], result: "Nivel estimado B1+" },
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

export const commitStats: { id: "frontend" | "backend"; label: string; carlos: number; nicolas: number }[] = [
  { id: "frontend", label: "Frontend", carlos: 72, nicolas: 51 },
  { id: "backend", label: "Backend", carlos: 33, nicolas: 30 },
];

// Recomendaciones para pedir correcciones a un agente.
export const agentRules = [
  "Describe qué esperabas y qué pasó; «no funciona» no basta.",
  "Da los pasos para repetir el fallo y pega el error completo.",
  "Pide la causa antes del arreglo, para que no tape el síntoma.",
  "Delimita el alcance: qué puede tocar y qué debe quedar igual.",
  "Di cómo se comprobará que quedó bien.",
  "Pide una corrección a la vez.",
];

export const verificationSteps = [
  { title: "Exige la prueba", detail: "El test que reproduce el fallo debe pasar, y los demás también." },
  { title: "Pruébalo como usuario real", detail: "Recorre el flujo completo, no solo la parte corregida." },
  { title: "Pregunta qué quedó sin verificar", detail: "Así sabes qué te toca revisar a ti." },
  { title: "Guarda lo aprendido", detail: "Déjalo escrito como regla para que el fallo no se repita." },
];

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
    group: "Agentes de IA",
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
    "Portafolio de Carlos Parra: desarrollo full stack, programación agéntica y supervisión de agentes de IA.",
  skipToContent: "Saltar al contenido",
  navLabel: "Secciones",
  menu: "Menú",
  navProject: "Proyecto",
  navAgents: "Agentes",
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
  liveDemo: "Ver en producción",
  modelRepo: "Código del modelo (versión inicial)",
  contributionsTitle: "Lo que construí",
  gradingTitle: "Cómo califica la IA",
  gradingIntro: "Cada respuesta abierta se puntúa con cinco criterios y se ubica en un nivel.",
  levelsLabel: "Niveles",
  chartTitle: "Commits del proyecto",
  chartNote: "Cuenta commits, no el tamaño del aporte. Excluye merges y el generador de código.",
  chartSelectorLabel: "Parte del proyecto",
  chartCarlos: "Carlos Parra",
  chartNicolas: "Nicolás",
  chartTableCaption: "Commits por autor",
  chartAuthor: "Autor",
  chartCommits: "Commits",
  chartShare: "Porcentaje",
  agentsTitle: "Cómo superviso agentes de IA",
  agentsIntro:
    "Trabajo con agentes que escriben código y soy quien decide si se entrega. Una corrección mal pedida trae otra ronda: esto es lo que conviene cuidar al pedirla.",
  agentRulesFile: "pedir-correcciones.md",
  verificationTitle: "Cuando el agente responda",
  experienceTitle: "Experiencia",
  skillsTitle: "Habilidades y herramientas",
  languagesTitle: "Idiomas",
  educationTitle: "Formación y proyecto de grado",
  diplomaAlt: "Título de Tecnólogo en Análisis y Desarrollo de Software expedido por el SENA",
  diplomaLink: "Ver el título en PDF",
  repoLink: "Ver repositorio",
  teamTitle: "Equipo de 4",
  contactTitle: "Hablemos",
  contactIntro: "Colaboro en proyectos de desarrollo full stack y agentes de IA.",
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
  terminalHelpProyectos: "va al proyecto destacado",
  terminalHelpExperiencia: "va a mi experiencia",
  terminalHelpAgentes: "cómo pedir correcciones a un agente",
  terminalHelpCv: "descarga mi CV",
  terminalHelpContacto: "cómo contactarme",
  terminalHelpClear: "limpia la pantalla",
  terminalNotFound: "comando no encontrado",
  terminalTryHelp: "Escribe help para ver los comandos.",
  terminalGoingProjects: "Abriendo el proyecto destacado…",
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
  donut: {
    name: "Gráfica de commits",
    how: "Dos círculos SVG con el trazo cortado a la medida de cada autor. Los porcentajes usan el método del resto mayor para sumar 100.",
  },
};

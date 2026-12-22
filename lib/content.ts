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
  shots: [
    {
      src: "/placement-test/landing.png",
      alt: "Inicio del Placement Test: lo que recibe cada persona, con un gráfico de radar de ejemplo",
      width: 1446,
      height: 918,
    },
    {
      src: "/placement-test/exam-page.png",
      alt: "Examen en curso: temporizador, cámara y micrófono activos, pregunta con imagen y hoja de respuestas",
      width: 1115,
      height: 905,
    },
    {
      src: "/placement-test/results.png",
      alt: "Resultados: nivel B1+ y botón para descargar el certificado en PDF",
      width: 1408,
      height: 911,
    },
    {
      src: "/placement-test/results-radar.png",
      alt: "Perfil por competencias en un gráfico de radar con cinco destrezas",
      width: 1492,
      height: 915,
    },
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

export const commitStats: { id: "frontend" | "backend"; label: string; carlos: number; nicolas: number }[] = [
  { id: "frontend", label: "Frontend", carlos: 72, nicolas: 51 },
  { id: "backend", label: "Backend", carlos: 33, nicolas: 30 },
];

export const agentRules = [
  "Pregúntame antes de hacer cualquier cambio.",
  "Nada de enlaces ni variables de entorno escritos en el código.",
  "Sin lógica quemada: los datos van en la base de datos.",
  "Entrégame el .sql aparte: lo reviso a mano con el equipo.",
  "Si pido cambiar una funcionalidad completa, migra: sin lógica heredada.",
  "Lo pequeño pero vital, como los pagos, se toca con bisturí.",
];

export const verificationSteps = [
  { title: "Leo los tests", detail: "Por ejemplo, 12/12 passed. Si algo falla, no hay entrega." },
  { title: "Pruebo como usuario real", detail: "Recorro el flujo completo como lo hará quien lo use." },
  { title: "Reporto al agente", detail: "Describo qué falló y pido la corrección." },
  { title: "Convierto el fallo en regla", detail: "La regla queda escrita para que no se repita." },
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
  galleryLabel: "Capturas del Placement Test",
  galleryPrev: "Captura anterior",
  galleryNext: "Captura siguiente",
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
    "Trabajo con agentes que escriben código y soy quien decide si se entrega. Estas son las reglas que les pongo y cómo verifico.",
  agentRulesFile: "reglas-del-agente.md",
  verificationTitle: "Antes de entregar",
  builtWithNote: "Este sitio lo construyó Claude Code bajo mi supervisión.",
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
  footerRights: "Hecho en Bogotá",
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
  terminalHelpAgentes: "mis reglas para agentes",
  terminalHelpCv: "descarga mi CV",
  terminalHelpContacto: "cómo contactarme",
  terminalHelpClear: "limpia la pantalla",
  terminalNotFound: "comando no encontrado",
  terminalTryHelp: "Escribe help para ver los comandos.",
  terminalGoingProjects: "Abriendo el proyecto destacado…",
  terminalGoingExperience: "Abriendo la experiencia…",
  terminalDownloadingCv: "Descargando el CV…",
  techniquesIntro: "Así está hecho cada efecto:",
};

export const techniqueTexts = {
  glass: {
    name: "Vidrio líquido",
    how: "Cada panel desenfoca y satura lo que hay detrás. En Chromium, además, un filtro SVG desplaza los píxeles de los bordes con un mapa de color, como una lente; en otros navegadores queda el esmerilado.",
  },
  liquid: {
    name: "Fondo líquido",
    how: "Un shader WebGL2 propio, sin librerías: ruido deformado por otro ruido y brillos calculados con la pendiente de la superficie. Corre a media resolución y 30 cuadros por segundo, se pausa si la pestaña no está a la vista y el cursor lo empuja.",
  },
  terminal: {
    name: "Terminal interactiva",
    how: "Los comandos son una función pura con pruebas unitarias; el componente solo dibuja la respuesta. Al cargar teclea whoami y, con movimiento reducido, responde de inmediato.",
  },
  cursor: {
    name: "Cursor magnético",
    how: "Una lente sigue al cursor, toma la forma de botones y enlaces y atrae unos píxeles a los más pequeños. En pantallas táctiles se cambia por una onda donde tocas.",
  },
  scroll: {
    name: "Animaciones al desplazarse",
    how: "CSS puro: animation-timeline: view() avanza cada entrada según cuánto se ve, sin escuchar el scroll en JavaScript. Donde no hay soporte, el contenido aparece tal cual.",
  },
  titles: {
    name: "Títulos variables",
    how: "Una sola fuente variable: los títulos ganan grosor y ancho al entrar en pantalla y, en el nombre, cada letra reacciona a la cercanía del cursor.",
  },
  donut: {
    name: "Gráfica de commits",
    how: "Dos círculos SVG con el trazo cortado a la medida de cada autor. Los porcentajes usan el método del resto mayor para sumar 100.",
  },
};

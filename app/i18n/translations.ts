export type Lang = "en" | "es";

export const t = {
  en: {
    playerOnline: "Player Online",
    subtitle: "Full-Stack Developer",
    heroDescription:
      "I build fast, clean, and reliable web applications. Currently online and accepting quests.",
    about: "About",
    aboutText:
      "Full-stack software developer with 2+ years of experience building scalable applications using TypeScript, React, Node.js, Python (FastAPI), PostgreSQL, AWS, and Docker. I work across the stack end-to-end, focused on reliable systems and intuitive user experiences. I thrive in environments that encourage ownership, learning, and continuous improvement.",
    skills: "Skills",
    experience: "Experience",
    projects: "Projects",
    contact: "Contact",
    contactText: "Open to interesting projects and opportunities.",
    contactCta: "Send a message.",
    footerSystems: "All systems",
    footerOperational: "operational",
  },
  es: {
    playerOnline: "Jugador en línea",
    subtitle: "Desarrollador Full-Stack",
    heroDescription:
      "Construyo aplicaciones web rápidas, limpias y confiables. Actualmente en línea y aceptando misiones.",
    about: "Sobre mí",
    aboutText:
      "Desarrollador full-stack con 2+ años de experiencia construyendo aplicaciones escalables con TypeScript, React, Node.js, Python (FastAPI), PostgreSQL, AWS y Docker. Trabajo en todo el stack de principio a fin, con foco en sistemas confiables y experiencias de usuario intuitivas. Me muevo bien en entornos que valoran el ownership, el aprendizaje y la mejora continua.",
    skills: "Habilidades",
    experience: "Experiencia",
    projects: "Proyectos",
    contact: "Contacto",
    contactText: "Abierto a proyectos interesantes y oportunidades.",
    contactCta: "Envía un mensaje.",
    footerSystems: "Todos los sistemas",
    footerOperational: "operacionales",
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type TranslationKeys = keyof (typeof t)["en"];

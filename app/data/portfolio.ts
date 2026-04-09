export type ProjectStatus = "LIVE" | "WIP";

export interface Project {
  title: string;
  period: string;
  description: string;
  description_es: string;
  tech: string[];
  href: string;
  status: ProjectStatus;
}

export interface Skill {
  name: string;
  level: number; // 1–5
}

export const companies: Project[] = [
  {
    title: "Mentulabs",
    period: "Jan 2025 – Present",
    description:
      "Build and scale AI-powered educational tools that enhance teaching workflows. Work across the full stack with React, NestJS, and FastAPI, orchestrating AI agents with ADK and implementing scalable frontend architectures. Also built internal tools that reduced setup time by ~65% and saved hours of repetitive work for the team.",
    description_es:
      "Construyo y escalo herramientas educativas con IA que mejoran los flujos de trabajo docente. Trabajo en todo el stack con React, NestJS y FastAPI, orquestando agentes de IA con ADK e implementando arquitecturas frontend escalables. También desarrollé herramientas internas que redujeron el tiempo de setup en ~65%.",
    tech: ["React", "TypeScript", "NestJS", "FastAPI", "Python", "AI Agents", "AWS"],
    href: "https://shaia.mentu.co/auth",
    status: "LIVE",
  },
  {
    title: "Snappr",
    period: "Jun 2024 – Dec 2024",
    description:
      "Full-stack development with TypeScript, React, Next.js, Node.js, and Python (Flask). Built AI-powered image processing workflows for e-commerce: background removal, image enhancement, and high-quality product image generation. Also improved data workflows and search capabilities.",
    description_es:
      "Desarrollo full-stack con TypeScript, React, Next.js, Node.js y Python (Flask). Construí flujos de procesamiento de imágenes con IA para e-commerce: eliminación de fondos, mejora de imágenes y generación de fotos de producto. También mejoré flujos de datos y capacidades de búsqueda.",
    tech: ["React", "Next.js", "TypeScript", "Node.js", "Python", "Flask", "AI"],
    href: "https://www.snappr.com/",
    status: "LIVE",
  },
  {
    title: "VélezReyes+",
    period: "Dec 2023 – Dec 2024",
    description:
      "Developed a full-stack email client with React, TypeScript, Python, and Flask — deployed on AWS with PostgreSQL on RDS. Built a machine learning model for fake news detection using scikit-learn and the OpenAI API, deployed on AWS Lambda and EC2.",
    description_es:
      "Desarrollé un cliente de correo full-stack con React, TypeScript, Python y Flask — desplegado en AWS con PostgreSQL en RDS. Construí un modelo de machine learning para detección de fake news con scikit-learn y la API de OpenAI, desplegado en AWS Lambda y EC2.",
    tech: ["React", "TypeScript", "Python", "Flask", "PostgreSQL", "AWS", "ML"],
    href: "https://velezreyesmas.com/",
    status: "LIVE",
  },
];

export const projects: Project[] = [
  {
    title: "Evennto",
    period: "2024 – Present",
    description: "My own project — a platform to discover and manage events. Currently in development.",
    description_es: "Mi propio proyecto — una plataforma para descubrir y gestionar eventos. Actualmente en desarrollo.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    href: "https://evennto.com/",
    status: "WIP",
  },
];

export const skills: Skill[] = [
  { name: "TypeScript",  level: 5 },
  { name: "React",       level: 5 },
  { name: "Next.js",     level: 4 },
  { name: "AI Agents",   level: 4 },
  { name: "Python",      level: 4 },
  { name: "NestJS",      level: 4 },
  { name: "FastAPI",     level: 4 },
  { name: "Node.js",     level: 4 },
  { name: "PostgreSQL",  level: 4 },
  { name: "AWS",         level: 3 },
  { name: "Flask",       level: 3 },
  { name: "Docker",      level: 3 },
];

export const links = [
  { label: "GitHub",   href: "https://github.com/Androusf/",                  external: true  },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/andresfeliperocha/", external: true  },
  { label: "Email",    href: "mailto:andresfrw@hotmail.com",                   external: false },
];

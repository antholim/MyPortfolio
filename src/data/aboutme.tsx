export interface AboutContent {
  index: string;
  label: string;
  role: string;
  tagline: string;
  description: string;
  now: string;
  nowLabel: string;
  portraitCaption: string;
  ctaPrimary: string;
  ctaResume: string;
  ctaContact: string;
}

export const ABOUT: Record<"English" | "French" | "Spanish", AboutContent> = {
  English: {
    index: "00",
    label: "About",
    role: "Software engineer · Concordia Co-op",
    tagline:
      "Building the data pipelines that make large-model inference cheap, and the systems that keep it honest.",
    description:
      "I'm Anthony Lim, a software engineering student at Concordia (Co-op, GPA 3.62), currently interning at IBM, consulting part-time at LH Sales Consulting, and joining Shopify's Product Sourcing team this winter. At IBM I built a parallel AI-agent testing platform over FastAPI and MCP and a query-routing classifier that cut LLM token costs by 40%. Previously, I worked on Google Workspace's AI Safety team on Apache Beam pipelines for bulk Gemini inference and synthetic data, and spent a year at Intelcom (Dragonfly) shipping Kotlin Android apps and event-driven C# microservices across 20+ sorting stations. I like the problems where the model is only half the work and the pipeline is the other half.",
    now: "IBM, Montreal",
    nowLabel: "Now",
    portraitCaption: "Anthony Lim, Montreal, QC",
    ctaPrimary: "antho.lim44@gmail.com",
    ctaResume: "Resume",
    ctaContact: "Get in touch",
  },
  French: {
    index: "00",
    label: "À propos",
    role: "Ingénieur logiciel · Concordia Co-op",
    tagline:
      "Bâtir les pipelines de données qui rendent l'inférence des grands modèles abordable, et les systèmes qui la gardent fiable.",
    description:
      "Je suis Anthony Lim, étudiant en génie logiciel à Concordia (Co-op, moyenne 3,62), présentement stagiaire chez IBM, consultant à temps partiel chez LH Sales Consulting, et je me joindrai à l'équipe Product Sourcing de Shopify cet hiver. Chez IBM, j'ai conçu une plateforme de test d'agents IA en parallèle sur FastAPI et MCP ainsi qu'un classificateur de routage qui a réduit les coûts en jetons LLM de 40 %. Auparavant, j'ai travaillé au sein de l'équipe sécurité IA de Google Workspace sur des pipelines Apache Beam pour l'inférence Gemini en masse et les données synthétiques, et passé un an chez Intelcom (Dragonfly) à livrer des applications Android en Kotlin et des microservices C# événementiels dans 20+ postes de tri. J'aime les problèmes où le modèle n'est que la moitié du travail et le pipeline en est l'autre moitié.",
    now: "IBM, Montréal",
    nowLabel: "Présentement",
    portraitCaption: "Anthony Lim, Montréal, QC",
    ctaPrimary: "antho.lim44@gmail.com",
    ctaResume: "CV",
    ctaContact: "Me contacter",
  },
  Spanish: {
    index: "00",
    label: "Sobre mí",
    role: "Ingeniero de software · Concordia Co-op",
    tagline:
      "Construyendo los pipelines de datos que abaratan la inferencia de modelos grandes, y los sistemas que la mantienen fiable.",
    description:
      "Soy Anthony Lim, estudiante de ingeniería de software en Concordia (Co-op, GPA 3.62), actualmente pasante en IBM, consultor a tiempo parcial en LH Sales Consulting, y me uniré al equipo de Product Sourcing de Shopify este invierno. En IBM construí una plataforma paralela de pruebas con agentes de IA sobre FastAPI y MCP y un clasificador de enrutamiento que redujo los costos de tokens LLM en un 40 %. Antes trabajé en el equipo de Seguridad de IA de Google Workspace en pipelines de Apache Beam para inferencia masiva con Gemini y datos sintéticos, y pasé un año en Intelcom (Dragonfly) desarrollando apps Android en Kotlin y microservicios en C# orientados a eventos para más de 20 estaciones de clasificación.",
    now: "IBM, Montreal",
    nowLabel: "Ahora",
    portraitCaption: "Anthony Lim, Montreal, QC",
    ctaPrimary: "antho.lim44@gmail.com",
    ctaResume: "CV",
    ctaContact: "Contáctame",
  },
};

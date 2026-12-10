import { Language } from "./translations";

export type ProjectPreviewKind =
  | "portfolio-nextjs"
  | "estudix"
  | "f1"
  | "poketcg"
  | "portfolio-design"
  | "biblioteca"
  | "calculadora-laje";

export interface PinnedProject {
  id: ProjectPreviewKind;
  repoName: string;
  githubUrl: string;
  primaryLanguage: string;
  technologies: string[];
  accentColor: string;
  title: Record<Language, string>;
  shortDescription: Record<Language, string>;
  fullDescription: Record<Language, string>;
  highlights: Record<Language, string[]>;
}

export const pinnedProjects: PinnedProject[] = [
  {
    id: "portfolio-nextjs",
    repoName: "portfolio-tecnologia",
    githubUrl: "https://github.com/isardrgs/portfolio-tecnologia",
    primaryLanguage: "TypeScript",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion"],
    accentColor: "#4B1535",
    title: {
      pt: "Este Portfólio",
      en: "This Portfolio",
      es: "Este Portafolio",
    },
    shortDescription: {
      pt: "Landing page multilíngue (PT/EN/ES) com modo claro/noturno, identidade autoral e previews interativos.",
      en: "Multilingual landing page (PT/EN/ES) with light/dark mode, custom identity, and interactive previews.",
      es: "Landing page multilingüe (PT/EN/ES) con modo claro/oscuro, identidad propia y vistas previas interactivas.",
    },
    fullDescription: {
      pt: "Este próprio portfólio desenvolvido em Next.js (App Router), React, TypeScript, Tailwind CSS e Motion — com suporte completo a 3 idiomas, tema claro e noturno e foco em usabilidade.",
      en: "This very portfolio built with Next.js (App Router), React, TypeScript, Tailwind CSS, and Motion — featuring 3 languages, light/dark mode, and usability-focused design.",
      es: "Este mismo portafolio desarrollado con Next.js (App Router), React, TypeScript, Tailwind CSS y Motion — con soporte para 3 idiomas, modo claro/oscuro y foco en usabilidad.",
    },
    highlights: {
      pt: [
        "Construído com Next.js 16, React 19, TypeScript e Tailwind CSS",
        "Internacionalização em Português, Inglês e Espanhol",
        "Tema claro/noturno com paleta autoral e animações em Motion",
      ],
      en: [
        "Built with Next.js 16, React 19, TypeScript, and Tailwind CSS",
        "Internationalization in Portuguese, English, and Spanish",
        "Light/dark theme with custom brand palette and Motion animations",
      ],
      es: [
        "Construido con Next.js 16, React 19, TypeScript y Tailwind CSS",
        "Internacionalización en Portugués, Inglés y Español",
        "Tema claro/oscuro con paleta propia y animaciones en Motion",
      ],
    },
  },
  {
    id: "estudix",
    repoName: "estudix-app",
    githubUrl: "https://github.com/isardrgs/estudix-app",
    primaryLanguage: "Dart",
    technologies: ["Flutter", "Dart", "MVC", "LLMs"],
    accentColor: "#7C5CFC",
    title: {
      pt: "Estudix",
      en: "Estudix",
      es: "Estudix",
    },
    shortDescription: {
      pt: "Plataforma de estudos com arquitetura MVC e LLMs que transforma PDFs e imagens em quizzes e mentoria.",
      en: "Study platform with MVC architecture and LLMs turning PDFs and images into quizzes and mentoring.",
      es: "Plataforma de estudios con arquitectura MVC y LLMs que transforma PDFs e imágenes en cuestionarios y mentoría.",
    },
    fullDescription: {
      pt: "Aplicação completa de estudos projetada com arquitetura MVC e integração com LLMs para converter PDFs e imagens em quizzes interativos e acompanhamento personalizado.",
      en: "Complete study application built with MVC architecture and LLM integration to convert PDFs and images into interactive quizzes and personalized guidance.",
      es: "Aplicación completa de estudios diseñada con arquitectura MVC e integración con LLMs para convertir PDFs e imágenes en cuestionarios interactivos y mentoría.",
    },
    highlights: {
      pt: [
        "Arquitetura MVC organizada e preparada para evolução",
        "Integração com LLMs para gerar quizzes a partir de PDFs e imagens",
        "Experiência mobile multiplataforma desenvolvida em Flutter",
      ],
      en: [
        "Clean MVC architecture designed for maintainability",
        "LLM integration generating quizzes from PDFs and images",
        "Cross-platform mobile experience built with Flutter",
      ],
      es: [
        "Arquitectura MVC organizada y mantenible",
        "Integración con LLMs para generar cuestionarios desde PDFs e imágenes",
        "Experiencia móvil multiplataforma desarrollada en Flutter",
      ],
    },
  },
  {
    id: "f1",
    repoName: "F1-Racing-Data",
    githubUrl: "https://github.com/isardrgs/F1-Racing-Data",
    primaryLanguage: "Python",
    technologies: ["Python", "FastF1", "JavaScript", "HTML & CSS"],
    accentColor: "#E11D48",
    title: {
      pt: "F1 Racing Data",
      en: "F1 Racing Data",
      es: "F1 Racing Data",
    },
    shortDescription: {
      pt: "Simulador e análise de telemetria de corridas e classificação de Fórmula 1 com Python e FastF1.",
      en: "Formula 1 race & qualifying telemetry simulator and data analysis built with Python and FastF1.",
      es: "Simulador y análisis de telemetría de carreras y clasificación de Fórmula 1 con Python y FastF1.",
    },
    fullDescription: {
      pt: "Projeto de ciência de dados e visualização que processa telemetria, tempos de volta e classificação de Fórmula 1 utilizando Python e FastF1 integrados à web.",
      en: "Data science and visualization project processing Formula 1 telemetry, lap times, and qualifying standings using Python and FastF1 on the web.",
      es: "Proyecto de ciencia de datos y visualización que procesa telemetría, tiempos de vuelta y clasificación de Fórmula 1 con Python y FastF1.",
    },
    highlights: {
      pt: [
        "Processamento de telemetria real de corridas com Python e FastF1",
        "Simulação de classificação e comparativo de voltas entre pilotos",
        "Interface web para exploração clara dos dados",
      ],
      en: [
        "Real race telemetry processing with Python and FastF1",
        "Qualifying simulation and driver lap comparisons",
        "Web interface for clear data exploration",
      ],
      es: [
        "Procesamiento de telemetría real con Python y FastF1",
        "Simulación de clasificación y comparativas de vueltas",
        "Interfaz web para exploración clara de los datos",
      ],
    },
  },
  {
    id: "poketcg",
    repoName: "poketcg-wiki",
    githubUrl: "https://github.com/isardrgs/poketcg-wiki",
    primaryLanguage: "JavaScript",
    technologies: ["JavaScript", "HTML", "CSS"],
    accentColor: "#FFAE42",
    title: {
      pt: "PokéTCG Wiki",
      en: "PokéTCG Wiki",
      es: "PokéTCG Wiki",
    },
    shortDescription: {
      pt: "Wiki interativa para consultar cartas, tipos e coleções de Pokémon TCG.",
      en: "Interactive wiki for browsing Pokémon TCG cards, types, and sets.",
      es: "Wiki interactiva para consultar cartas, tipos y colecciones de Pokémon TCG.",
    },
    fullDescription: {
      pt: "Enciclopédia web para consulta de cartas de Pokémon Trading Card Game, com navegação estruturada por tipos, raridades e detalhes visuais.",
      en: "Web encyclopedia for browsing Pokémon Trading Card Game cards, structured by types, rarities, and visual details.",
      es: "Enciclopedia web para consultar cartas de Pokémon Trading Card Game, estructurada por tipos, rarezas y detalles visuales.",
    },
    highlights: {
      pt: [
        "Busca e exibição dinâmica de cartas com JavaScript",
        "Organização visual clara por coleção e raridade",
        "Layout responsivo para desktop e celular",
      ],
      en: [
        "Dynamic card search and rendering with JavaScript",
        "Clear visual organization by set and rarity",
        "Responsive layout across desktop and mobile",
      ],
      es: [
        "Búsqueda y renderizado dinámico de cartas con JavaScript",
        "Organización visual clara por colección y rareza",
        "Diseño responsivo en escritorio y móvil",
      ],
    },
  },
  {
    id: "portfolio-design",
    repoName: "Portfolio-Design",
    githubUrl: "https://github.com/isardrgs/Portfolio-Design",
    primaryLanguage: "CSS",
    technologies: ["HTML", "CSS", "UI Design"],
    accentColor: "#F3C8DC",
    title: {
      pt: "Portfólio de Design",
      en: "Design Portfolio",
      es: "Portafolio de Diseño",
    },
    shortDescription: {
      pt: "Portfólio de identidade visual e peças gráficas construído com HTML e CSS.",
      en: "Visual identity and graphic design portfolio crafted with HTML and CSS.",
      es: "Portafolio de identidad visual y piezas gráficas construido con HTML y CSS.",
    },
    fullDescription: {
      pt: "Vitrine de projetos de design gráfico e identidade visual desenvolvida em HTML e CSS puros, com foco em tipografia, composição e responsividade.",
      en: "Graphic design and visual identity showcase built with pure HTML and CSS, focused on typography, composition, and responsiveness.",
      es: "Vitrina de proyectos de diseño gráfico e identidad visual desarrollada en HTML y CSS puros, enfocada en tipografía y composición.",
    },
    highlights: {
      pt: [
        "Estética editorial construída 100% em HTML e CSS",
        "Foco em identidade visual, tipografia e apresentação de marca",
        "Layout responsivo e carregamento rápido",
      ],
      en: [
        "Editorial aesthetic built 100% in HTML and CSS",
        "Focused on brand identity, typography, and presentation",
        "Responsive layout with fast load times",
      ],
      es: [
        "Estética editorial construida 100% en HTML y CSS",
        "Enfoque en identidad visual, tipografía y marca",
        "Diseño responsivo y carga rápida",
      ],
    },
  },
  {
    id: "biblioteca",
    repoName: "Projeto-Biblioteca-Virtual",
    githubUrl: "https://github.com/isardrgs/Projeto-Biblioteca-Virtual",
    primaryLanguage: "CSS",
    technologies: ["HTML", "CSS"],
    accentColor: "#4B1535",
    title: {
      pt: "Biblioteca Virtual",
      en: "Virtual Library",
      es: "Biblioteca Virtual",
    },
    shortDescription: {
      pt: "Interface de Biblioteca Virtual desenvolvida como projeto acadêmico.",
      en: "Virtual Library web interface built as a university project.",
      es: "Interfaz de Biblioteca Virtual desarrollada como proyecto universitario.",
    },
    fullDescription: {
      pt: "Sistema visual de catálogo de livros para faculdade, estruturado para facilitar a busca de títulos por categoria, autor e disponibilidade.",
      en: "University book catalog interface designed to make discovering titles by category, author, and availability effortless.",
      es: "Sistema visual de catálogo de libros para universidad, estructurado para facilitar la búsqueda por categoría, autor y disponibilidad.",
    },
    highlights: {
      pt: [
        "Organização clara de acervo acadêmico por categorias",
        "Foco em legibilidade e navegação intuitiva",
        "HTML semântico e CSS responsivo",
      ],
      en: [
        "Clear organization of academic catalog by category",
        "Focus on readability and intuitive navigation",
        "Semantic HTML and responsive CSS",
      ],
      es: [
        "Organización clara del catálogo académico por categorías",
        "Enfoque en legibilidad y navegación intuitiva",
        "HTML semántico y CSS responsivo",
      ],
    },
  },
  {
    id: "calculadora-laje",
    repoName: "Calculadora-de-Laje",
    githubUrl: "https://github.com/isardrgs/Calculadora-de-Laje",
    primaryLanguage: "HTML",
    technologies: ["HTML", "CSS", "JavaScript"],
    accentColor: "#C8E64A",
    title: {
      pt: "Calculadora de Laje",
      en: "Slab Calculator",
      es: "Calculadora de Losa",
    },
    shortDescription: {
      pt: "Ferramenta web prática para estimar materiais e medidas de lajes.",
      en: "Practical web calculator to estimate concrete slab materials and dimensions.",
      es: "Herramienta web práctica para estimar materiales y medidas de losas.",
    },
    fullDescription: {
      pt: "Aplicação web direta ao ponto que automatiza cálculos de área, volume e estimativa de insumos para lajes, reduzindo erros manuais.",
      en: "Straightforward web utility that automates area, volume, and material estimations for concrete slabs, reducing manual errors.",
      es: "Aplicación web práctica que automatiza cálculos de área, volumen y estimación de materiales para losas, reduciendo errores.",
    },
    highlights: {
      pt: [
        "Cálculo instantâneo com feedback visual claro em JavaScript",
        "Formulário objetivo e responsivo",
        "Foco em utilidade real e prevenção de erros de entrada",
      ],
      en: [
        "Instant calculations with clear visual feedback in JavaScript",
        "Straightforward and responsive form",
        "Focused on real-world utility and input error prevention",
      ],
      es: [
        "Cálculo instantáneo con feedback visual claro en JavaScript",
        "Formulario objetivo y responsivo",
        "Enfoque en utilidad real y prevención de errores",
      ],
    },
  },
];

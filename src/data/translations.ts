export type Language = "pt" | "en" | "es";

export interface TranslationContent {
  nav: {
    home: string;
    skills: string;
    about: string;
    projects: string;
    contact: string;
    themeLight: string;
    themeDark: string;
    langTooltip: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    badge: string;
    greeting: string;
    headlineStart: string;
    headlineHighlight1: string;
    headlineMiddle: string;
    headlineHighlight2: string;
    headlineEnd: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    petTip: string;
    petMessages: string[];
    scrollHint: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    pillars: {
      title: string;
      description: string;
      tags: string[];
    }[];
    curiosityLabel: string;
    curiosityTitle: string;
    curiosityText: string;
    curiosityTags: string[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAll: string;
    previewBtn: string;
    codeBtn: string;
    pinnedBadge: string;
    illustrativeNotice: string;
    modal: {
      close: string;
      techStack: string;
      openGithub: string;
      interactiveNote: string;
    };
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    githubTitle: string;
    githubSubtitle: string;
    linkedinTitle: string;
    linkedinSubtitle: string;
    emailTitle: string;
    copyEmail: string;
    copied: string;
    sendEmail: string;
  };
  footer: {
    madeBy: string;
    backToTop: string;
    rights: string;
  };
  notFound: {
    title: string;
    description: string;
    backHome: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  pt: {
    nav: {
      home: "Início",
      skills: "Stack",
      about: "Sobre",
      projects: "Projetos",
      contact: "Contato",
      themeLight: "Ativar modo claro",
      themeDark: "Ativar modo noturno",
      langTooltip: "Trocar idioma",
      menuOpen: "Abrir menu",
      menuClose: "Fechar menu",
    },
    hero: {
      badge: "Ciência da Computação · Full-Stack, Dados & IA",
      greeting: "Olá, eu sou",
      headlineStart: "Desenvolvimento",
      headlineHighlight1: "Full-Stack",
      headlineMiddle: ", Dados &",
      headlineHighlight2: "Inteligência Artificial",
      headlineEnd: ".",
      subtitle:
        "Estudante de Ciência da Computação. Desenvolvo aplicações web e desktop completas, modelos de Machine Learning e análises de dados com foco em engenharia sólida e boa experiência de uso.",
      ctaPrimary: "Ver Projetos",
      ctaSecondary: "Entrar em Contato",
      petTip: "Clique no mascote",
      petMessages: [
        "Bem-vindo(a) ao portfólio da Isabelle.",
        "Você pode alternar o tema claro e noturno no topo.",
        "Disponível em Português, Inglês e Espanhol.",
        "Clique em qualquer projeto abaixo para ver o preview.",
      ],
      scrollHint: "Ver stack tecnológico",
    },
    skills: {
      eyebrow: "Stack Tecnológico",
      title: "Stack Tecnológico",
      subtitle: "Linguagens, frameworks e ferramentas",
    },
    about: {
      eyebrow: "Áreas de Atuação",
      title: "O que eu construo",
      lead: "Unindo base acadêmica em Ciência da Computação com projetos práticos em engenharia de software, dados e IA.",
      pillars: [
        {
          title: "Engenharia de Software & Full-Stack",
          description:
            "Desenvolvimento de aplicações completas web e desktop com React, FastAPI e Electron — incluindo o Estudix (arquitetura MVC com LLMs que transforma PDFs e imagens em quizzes e mentoria) e aplicativos empacotados como o Pokedex Quiz.",
          tags: ["React", "FastAPI", "Electron", "MVC & LLMs"],
        },
        {
          title: "Ciência de Dados, IA & Visão Computacional",
          description:
            "Construção de modelos de Machine Learning (como classificador de imagens geradas por IA vs. humanas com Human-in-the-Loop), simuladores de telemetria de Fórmula 1 com FastF1 e dashboards analíticos no Power BI.",
          tags: ["Python", "Scikit-Learn", "OpenCV", "Power BI"],
        },
      ],
      curiosityLabel: "Além do código · Curiosidade",
      curiosityTitle: "Design Gráfico, UI e Empreendedorismo",
      curiosityText:
        "Fora da programação, atuo como designer freelancer em identidade visual e UI — e também já empreendi com minha própria loja de acessórios, a Bellique. Essa vivência reforça meu olhar para estética, clareza e usabilidade nos sistemas que desenvolvo.",
      curiosityTags: ["Identidade Visual", "UI Design", "Bellique"],
    },
    projects: {
      eyebrow: "Fixados do GitHub · @isardrgs",
      title: "Projetos em Destaque",
      subtitle:
        "Meus projetos em destaque no GitHub (incluindo este portfólio). Clique no preview para ampliar os detalhes ou abra o repositório diretamente.",
      filterAll: "Todos",
      previewBtn: "Ver Preview",
      codeBtn: "Código no GitHub",
      pinnedBadge: "Fixado",
      illustrativeNotice:
        "Aviso: as imagens de preview abaixo são meramente ilustrativas e não representam capturas reais dos projetos.",
      modal: {
        close: "Fechar preview (Esc)",
        techStack: "Tecnologias usadas",
        openGithub: "Abrir repositório no GitHub",
        interactiveNote:
          "Imagem meramente ilustrativa — não representa uma captura real do projeto.",
      },
    },
    contact: {
      eyebrow: "Contato",
      title: "Vamos conversar",
      subtitle:
        "Escolha o canal que preferir para falar sobre oportunidades, projetos ou colaborações.",
      githubTitle: "GitHub",
      githubSubtitle: "github.com/isardrgs",
      linkedinTitle: "LinkedIn",
      linkedinSubtitle: "linkedin.com/in/isardrgs",
      emailTitle: "E-mail direto",
      copyEmail: "Copiar",
      copied: "Copiado!",
      sendEmail: "Enviar e-mail",
    },
    footer: {
      madeBy: "Desenvolvido com Next.js, React, TypeScript e Tailwind CSS por Isabelle",
      backToTop: "Voltar ao topo",
      rights: "Todos os direitos reservados.",
    },
    notFound: {
      title: "Página não encontrada",
      description:
        "O endereço acessado não existe. Volte para a página inicial do portfólio.",
      backHome: "Voltar ao início",
    },
  },

  en: {
    nav: {
      home: "Home",
      skills: "Stack",
      about: "About",
      projects: "Projects",
      contact: "Contact",
      themeLight: "Switch to light mode",
      themeDark: "Switch to dark mode",
      langTooltip: "Change language",
      menuOpen: "Open menu",
      menuClose: "Close menu",
    },
    hero: {
      badge: "Computer Science · Full-Stack, Data & AI",
      greeting: "Hi, I'm",
      headlineStart: "Full-Stack",
      headlineHighlight1: "Engineering",
      headlineMiddle: ", Data &",
      headlineHighlight2: "Artificial Intelligence",
      headlineEnd: ".",
      subtitle:
        "Computer Science undergraduate. I build end-to-end web and desktop applications, Machine Learning models, and data analytics focused on solid engineering and clear user experience.",
      ctaPrimary: "View Projects",
      ctaSecondary: "Get in Touch",
      petTip: "Click the mascot",
      petMessages: [
        "Welcome to Isabelle's portfolio.",
        "You can switch between light and dark mode at the top.",
        "Available in Portuguese, English, and Spanish.",
        "Click any project below to view its preview.",
      ],
      scrollHint: "View tech stack",
    },
    skills: {
      eyebrow: "Tech Stack",
      title: "Tech Stack",
      subtitle: "Languages, frameworks, and tools",
    },
    about: {
      eyebrow: "Focus Areas",
      title: "What I build",
      lead: "Combining a Computer Science foundation with hands-on projects in software engineering, data, and AI.",
      pillars: [
        {
          title: "Software Engineering & Full-Stack",
          description:
            "End-to-end web and desktop apps with React, FastAPI, and Electron — including Estudix (an MVC + LLM study platform turning PDFs and images into quizzes and mentoring) and packaged apps like Pokedex Quiz.",
          tags: ["React", "FastAPI", "Electron", "MVC & LLMs"],
        },
        {
          title: "Data Science, AI & Computer Vision",
          description:
            "Building Machine Learning models (such as an AI-generated vs. human image classifier with Human-in-the-Loop UI), Formula 1 race telemetry simulators with FastF1, and Power BI analytical dashboards.",
          tags: ["Python", "Scikit-Learn", "OpenCV", "Power BI"],
        },
      ],
      curiosityLabel: "Beyond Code · Side Note",
      curiosityTitle: "Graphic Design, UI & Entrepreneurship",
      curiosityText:
        "Outside programming, I work as a freelance visual identity and UI designer — and I previously founded my own accessories brand, Bellique. That background brings a sharp eye for visual clarity and usability to the software I build.",
      curiosityTags: ["Visual Identity", "UI Design", "Bellique"],
    },
    projects: {
      eyebrow: "Pinned on GitHub · @isardrgs",
      title: "Featured Projects",
      subtitle:
        "My featured GitHub repositories (including this portfolio). Click any preview to view details or open the repository directly.",
      filterAll: "All",
      previewBtn: "View Preview",
      codeBtn: "GitHub Code",
      pinnedBadge: "Pinned",
      illustrativeNotice:
        "Note: the preview images below are illustrative only and do not represent actual screenshots of the projects.",
      modal: {
        close: "Close preview (Esc)",
        techStack: "Technologies used",
        openGithub: "Open repository on GitHub",
        interactiveNote:
          "Illustrative image only — not an actual screenshot of the project.",
      },
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's connect",
      subtitle:
        "Choose your preferred channel to talk about opportunities, projects, or collaborations.",
      githubTitle: "GitHub",
      githubSubtitle: "github.com/isardrgs",
      linkedinTitle: "LinkedIn",
      linkedinSubtitle: "linkedin.com/in/isardrgs",
      emailTitle: "Direct email",
      copyEmail: "Copy",
      copied: "Copied!",
      sendEmail: "Send email",
    },
    footer: {
      madeBy: "Built with Next.js, React, TypeScript & Tailwind CSS by Isabelle",
      backToTop: "Back to top",
      rights: "All rights reserved.",
    },
    notFound: {
      title: "Page not found",
      description:
        "The page you are looking for does not exist. Return to the portfolio home page.",
      backHome: "Back to home",
    },
  },

  es: {
    nav: {
      home: "Inicio",
      skills: "Stack",
      about: "Sobre mí",
      projects: "Proyectos",
      contact: "Contacto",
      themeLight: "Activar modo claro",
      themeDark: "Activar modo oscuro",
      langTooltip: "Cambiar idioma",
      menuOpen: "Abrir menú",
      menuClose: "Cerrar menú",
    },
    hero: {
      badge: "Ciencias de la Computación · Full-Stack, Datos e IA",
      greeting: "Hola, soy",
      headlineStart: "Desarrollo",
      headlineHighlight1: "Full-Stack",
      headlineMiddle: ", Datos e",
      headlineHighlight2: "Inteligencia Artificial",
      headlineEnd: ".",
      subtitle:
        "Estudiante de Ciencias de la Computación. Desarrollo aplicaciones web y de escritorio completas, modelos de Machine Learning y análisis de datos con enfoque en ingeniería sólida y buena experiencia de usuario.",
      ctaPrimary: "Ver Proyectos",
      ctaSecondary: "Contactar",
      petTip: "Haz clic en la mascota",
      petMessages: [
        "Bienvenido(a) al portafolio de Isabelle.",
        "Puedes alternar entre modo claro y oscuro arriba.",
        "Disponible en Portugués, Inglés y Español.",
        "Haz clic en cualquier proyecto abajo para ver la vista previa.",
      ],
      scrollHint: "Ver stack tecnológico",
    },
    skills: {
      eyebrow: "Stack Tecnológico",
      title: "Stack Tecnológico",
      subtitle: "Lenguajes, frameworks y herramientas",
    },
    about: {
      eyebrow: "Áreas de Enfoque",
      title: "Lo que construyo",
      lead: "Uniendo formación en Ciencias de la Computación con proyectos prácticos en ingeniería de software, datos e IA.",
      pillars: [
        {
          title: "Ingeniería de Software y Full-Stack",
          description:
            "Desarrollo de aplicaciones web y de escritorio con React, FastAPI y Electron — incluyendo Estudix (arquitectura MVC con LLMs que transforma PDFs e imágenes en cuestionarios y mentoría) y apps como Pokedex Quiz.",
          tags: ["React", "FastAPI", "Electron", "MVC y LLMs"],
        },
        {
          title: "Ciencia de Datos, IA y Visión Computacional",
          description:
            "Construcción de modelos de Machine Learning (como un clasificador de imágenes generadas por IA vs. humanas con Human-in-the-Loop), simuladores de telemetría de Fórmula 1 con FastF1 y dashboards en Power BI.",
          tags: ["Python", "Scikit-Learn", "OpenCV", "Power BI"],
        },
      ],
      curiosityLabel: "Más allá del código · Curiosidad",
      curiosityTitle: "Diseño Gráfico, UI y Emprendimiento",
      curiosityText:
        "Fuera de la programación, trabajo como diseñadora freelance de identidad visual y UI — y también emprendí con mi propia tienda de accesorios, Bellique. Esa experiencia aporta un cuidado especial por la estética y la usabilidad en los sistemas que desarrollo.",
      curiosityTags: ["Identidad Visual", "UI Design", "Bellique"],
    },
    projects: {
      eyebrow: "Fijados de GitHub · @isardrgs",
      title: "Proyectos Destacados",
      subtitle:
        "Mis proyectos destacados en GitHub (incluyendo este portafolio). Haz clic en cualquier vista previa para ver más detalles o abrir el repositorio.",
      filterAll: "Todos",
      previewBtn: "Ver Preview",
      codeBtn: "Código en GitHub",
      pinnedBadge: "Fijado",
      illustrativeNotice:
        "Aviso: las imágenes de vista previa a continuación son solo ilustrativas y no representan capturas reales de los proyectos.",
      modal: {
        close: "Cerrar vista previa (Esc)",
        techStack: "Tecnologías usadas",
        openGithub: "Abrir repositorio en GitHub",
        interactiveNote:
          "Imagen meramente ilustrativa — no representa una captura real del proyecto.",
      },
    },
    contact: {
      eyebrow: "Contacto",
      title: "Hablemos",
      subtitle:
        "Elige el canal que prefieras para conversar sobre oportunidades, proyectos o colaboraciones.",
      githubTitle: "GitHub",
      githubSubtitle: "github.com/isardrgs",
      linkedinTitle: "LinkedIn",
      linkedinSubtitle: "linkedin.com/in/isardrgs",
      emailTitle: "Correo directo",
      copyEmail: "Copiar",
      copied: "¡Copiado!",
      sendEmail: "Enviar correo",
    },
    footer: {
      madeBy: "Desarrollado con Next.js, React, TypeScript y Tailwind CSS por Isabelle",
      backToTop: "Volver arriba",
      rights: "Todos los derechos reservados.",
    },
    notFound: {
      title: "Página no encontrada",
      description:
        "La dirección que buscas no existe. Vuelve a la página principal del portafolio.",
      backHome: "Volver al inicio",
    },
  },
};

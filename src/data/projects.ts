export type ProjectAccent = "rose" | "lilac" | "gold" | "sage";

export type Project = {
    slug: string;
    title: string;
    tagline: string;
    description: string;
    category: string;
    stack: string[];
    /** Short, checkable achievements shown as tags. */
    points: string[];
    role: string;
    year: string;
    href: string;
    repo?: string;
    image?: string;
    /** Looping screen recording; `image` is its poster. */
    video?: string;
    highlight?: string;
    publication?: { title: string; authors: string; venue: string };
    accent: ProjectAccent;
    featured?: boolean;
};

export const projects: Project[] = [
    {
        slug: "stilo",
        title: "Stilo",
        tagline: "Moda que piensa contigo",
        description:
            "Plataforma inteligente para la gestión de outfits y recomendación de prendas, que combina **análisis de colorimetría**, algoritmos de recomendación basados en embeddings y un **asesor de imagen impulsado por inteligencia artificial**.",
        category: "Inteligencia artificial · Mobile",
        stack: ["React Native", "Expo", "NestJS", "Azure Face API"],
        points: ["Pruebas con 14 usuarios", "ISO 9241-11", "Gestión con PMBOK"],
        role: "Diseño UX/UI · Desarrollo Full-Stack · Evaluación de usabilidad",
        publication: {
            title: "Stilo: An Interactive Fashion Recommendation System Designed to Support Cognitive Load and Optimize Wardrobe Choices",
            authors: "Danna Sandez, Fernando Haro, Hector Zatarain-Aceves y Karina Caro",
            venue: "MexIHC 2026, 11.ª Conferencia Mexicana de Interacción Humano-Computadora · AMexIHC · Ensenada, B.C., 27–30 de octubre de 2026",
        },
        year: "2025",
        href: "https://stilo.fharo.dev/",
        image: "/stilo-es.jpg",
        video: "/stilo-demo-es.mp4",
        accent: "rose",
        featured: true,
    },
    {
        slug: "nasa-space-apps",
        title: "NASA Explorer",
        tagline: "Biología espacial con IA",
        description:
            "Sistema inteligente de exploración en biología espacial que utiliza inteligencia artificial y visualización interactiva para facilitar la consulta de investigaciones científicas de la NASA **mediante lenguaje natural**.",
        category: "Hackathon Nasa Space Apps · Web",
        stack: ["React", "Vite", "JavaScript", "Tailwind CSS"],
        points: ["1er lugar entre 16 equipos", "Nominado global entre 11,500+ proyectos", "Co-lideré el frontend"],
        role: "Diseño UX/UI · Desarrollo Frontend",
        year: "2025",
        href: "https://nasaexplorer2025.vercel.app/",
        image: "/nasa-explorer.png",
        video: "/nasa-demo.mp4",
        repo: "https://github.com/tessarivas/NASA2025_FRONT",
        highlight: "1er lugar",
        accent: "sage",
    },
    {
        slug: "mujeres-stem",
        title: "Mujeres en STEM",
        tagline: "Comunidad y vocación en STEM",
        description:
            "Plataforma web informativa que promueve la **participación femenina en ciencia, tecnología, ingeniería y matemáticas** mediante una red social, un test vocacional personalizado y contenido inspirador sobre mujeres líderes latinoamericanas.",
        category: "Comunidad · Web",
        stack: ["React", "Next.js", "Vercel", "Tailwind CSS"],
        points: ["Red social", "Test vocacional"],
        role: "Diseño UX/UI · Desarrollo Full-Stack",
        year: "2026",
        href: "https://mas-mujeres-stem.vercel.app/home",
        image: "/mujeres-stem.png",
        video: "/stem-demo-es.mp4",
        repo: "https://github.com/dannasndz/CoreGirls-SheShips",
        accent: "gold",
    },
    {
        slug: "onda",
        title: "Onda",
        tagline: "Descubre música a tu medida",
        description:
            "Plataforma web de descubrimiento musical con **recomendaciones personalizadas**, que facilita encontrar nuevas canciones de acuerdo con las preferencias de cada usuario.",
        category: "Producto · Web",
        stack: ["Next.js", "PostgreSQL", "Docker", "Vercel", "Railway", "Tailwind CSS"],
        points: ["API REST y autenticación", "Diseño de base de datos", "CI/CD"],
        role: "Diseño UX/UI · Desarrollo Full-Stack",
        year: "2025",
        href: "https://github.com/dannasndz/Onda",
        image: "/onda.png",
        accent: "lilac",
    },
];

export type ProjectText = {
    title: string;
    image?: string;
    video?: string;
    tagline: string;
    description: string;
    category: string;
    role: string;
    points: string[];
    highlight?: string;
    publication?: { title: string; authors: string; venue: string };
};

export const projectsEn: Record<string, ProjectText> = {
    stilo: {
        title: "Stilo",
        image: "/stilo-en.jpg",
        video: "/stilo-demo-en.mp4",
        tagline: "Fashion that thinks with you",
        description:
            "An intelligent outfit management and clothing recommendation platform that combines **color analysis**, embedding-based recommendations, and an **AI-powered image advisor**.",
        category: "Artificial intelligence · Mobile",
        role: "UX/UI Design · Full-Stack Development · Usability Evaluation",
        points: ["Tested with 14 users", "ISO 9241-11", "Managed with PMBOK"],
        publication: {
            title: "Stilo: An Interactive Fashion Recommendation System Designed to Support Cognitive Load and Optimize Wardrobe Choices",
            authors: "Danna Sandez, Fernando Haro, Hector Zatarain-Aceves and Karina Caro",
            venue: "MexIHC 2026, 11th Mexican International Conference on Human-Computer Interaction · AMexIHC · Ensenada, B.C., October 27–30, 2026",
        },
    },
    "nasa-space-apps": {
        title: "NASA Explorer",
        tagline: "Space biology with AI",
        description:
            "An intelligent space biology exploration system that uses AI and interactive visualization to query NASA scientific research **in natural language**.",
        category: "Hackathon Nasa Space Apps · AI",
        role: "UX/UI Design · Frontend Development",
        points: ["1st place of 16 teams", "Global nominee among 11,500+ projects", "Co-led the frontend"],
        highlight: "1st place",
    },
    "mujeres-stem": {
        title: "Women in STEM",
        tagline: "Community and vocation in STEM",
        description:
            "An informational web platform that promotes **women's participation in science, technology, engineering, and math** through a social network, a personalized vocational test, and inspiring content about Latin American women leaders.",
        category: "Community · Web",
        role: "UX/UI Design · Full-Stack Development",
        points: ["Social network", "Vocational test"],
    },
    onda: {
        title: "Onda",
        tagline: "Discover music made for you",
        description:
            "A music discovery web platform with **personalized recommendations** that helps people find new songs based on their preferences.",
        category: "Product · Web",
        role: "UX/UI Design · Full-Stack Development",
        points: ["REST API and auth", "Database design", "CI/CD"],
    },
};

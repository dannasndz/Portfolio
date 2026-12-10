export type ProjectAccent = "rose" | "lilac" | "gold" | "sage";

export type Project = {
    slug: string;
    title: string;
    tagline: string;
    description: string;
    category: string;
    stack: string[];
    role: string;
    year: string;
    href: string;
    image?: string;
    highlight?: string;
    accent: ProjectAccent;
    featured?: boolean;
};

export const projects: Project[] = [
    {
        slug: "stilo",
        title: "Stilo",
        tagline: "Moda que piensa contigo",
        description:
            "Plataforma inteligente para la gestión de outfits y recomendación de prendas, que combina análisis de colorimetría, algoritmos de recomendación basados en embeddings y un asesor de imagen impulsado por inteligencia artificial.",
        category: "Inteligencia artificial · Mobile",
        stack: ["React Native", "Azure", "Expo", "TypeScript"],
        role: "Diseño UX/UI · Desarrollo Full-Stack",
        year: "2025",
        href: "https://stilo.fharo.dev/",
        accent: "rose",
        featured: true,
    },
    {
        slug: "nasa-space-apps",
        title: "NASA Space Apps",
        tagline: "Biología espacial con IA",
        description:
            "Sistema inteligente de exploración en biología espacial que utiliza inteligencia artificial y visualización interactiva para facilitar la consulta de investigaciones científicas de la NASA mediante lenguaje natural.",
        category: "Hackathon · IA",
        stack: ["React", "Vite", "JavaScript", "Tailwind CSS"],
        role: "Diseño UX/UI · Desarrollo Frontend",
        year: "2024",
        href: "https://github.com/tessarivas/NASA2025_FRONT",
        highlight: "1er lugar",
        accent: "sage",
    },
    {
        slug: "mujeres-stem",
        title: "Mujeres en STEM",
        tagline: "Comunidad y vocación en STEM",
        description:
            "Plataforma web informativa que promueve la participación femenina en ciencia, tecnología, ingeniería y matemáticas mediante una red social, un test vocacional personalizado y contenido inspirador sobre mujeres líderes latinoamericanas.",
        category: "Comunidad · Web",
        stack: ["React", "Next.js", "Vercel", "Tailwind CSS"],
        role: "Diseño UX/UI · Desarrollo Full-Stack",
        year: "2024",
        href: "https://github.com/dannasndz/CoreGirls-SheShips",
        accent: "gold",
    },
    {
        slug: "onda",
        title: "Sistema Onda",
        tagline: "Descubre música a tu medida",
        description:
            "Plataforma web de descubrimiento musical con recomendaciones personalizadas, que facilita encontrar nuevas canciones de acuerdo con las preferencias de cada usuario.",
        category: "Producto · Web",
        stack: ["Next.js", "Vercel", "Railway", "Tailwind CSS"],
        role: "Diseño UX/UI · Desarrollo Full-Stack",
        year: "2025",
        href: "https://github.com/dannasndz/Onda",
        accent: "lilac",
    },
];

export type ProjectText = {
    title: string;
    tagline: string;
    description: string;
    category: string;
    role: string;
    highlight?: string;
};

export const projectsEn: Record<string, ProjectText> = {
    stilo: {
        title: "Stilo",
        tagline: "Fashion that thinks with you",
        description:
            "An intelligent outfit management and clothing recommendation platform that combines color analysis, embedding-based recommendations, and an AI-powered image advisor.",
        category: "Artificial intelligence · Mobile",
        role: "UX/UI Design · Full-Stack Development",
    },
    "nasa-space-apps": {
        title: "NASA Space Apps",
        tagline: "Space biology with AI",
        description:
            "An intelligent space biology exploration system that uses AI and interactive visualization to query NASA scientific research in natural language.",
        category: "Hackathon · AI",
        role: "UX/UI Design · Frontend Development",
        highlight: "1st place",
    },
    "mujeres-stem": {
        title: "Women in STEM",
        tagline: "Community and vocation in STEM",
        description:
            "An informational web platform that promotes women's participation in science, technology, engineering, and math through a social network, a personalized vocational test, and inspiring content about Latin American women leaders.",
        category: "Community · Web",
        role: "UX/UI Design · Full-Stack Development",
    },
    onda: {
        title: "Onda System",
        tagline: "Discover music made for you",
        description:
            "A music discovery web platform with personalized recommendations that helps people find new songs based on their preferences.",
        category: "Product · Web",
        role: "UX/UI Design · Full-Stack Development",
    },
};

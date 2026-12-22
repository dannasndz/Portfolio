export type GalleryEvent = {
    id: string;
    image: string;
    /** CSS object-position, for photos whose faces would be cropped when centred. */
    focus?: string;
    title: string;
    subtitle: string;
    description: string;
    date?: string;
    role?: string;
    result?: string;
    link?: string;
};

export const galleryEvents: GalleryEvent[] = [
    {
        id: "icpc",
        image: "/img1.jpeg",
        title: "ICPC",
        subtitle: "Programación competitiva",
        description:
            "Participación en el International Collegiate Programming Contest: resolución de problemas de **algoritmos y estructuras de datos** en equipo y bajo presión. En el **Gran Premio de México 2025** quedamos en el **lugar 235 de 749 equipos registrados**.",
        date: "24 de abril – 31 de octubre de 2025",
        role: "Equipo de programación",
    },
    {
        id: "nasa-space-apps",
        image: "/img3.jpeg",
        title: "NASA Space Apps",
        subtitle: "Hackathon Global",
        description:
            "Hackathon global de la NASA, edición 2025 «Learn, Launch, Lead», en 167 países y territorios. Ganamos el **primer lugar entre 16 equipos locales** con NASA Explorer, para el reto «Build a Space Biology Knowledge Engine». **Co-lideré el frontend** y co-diseñé los prototipos. Además, fuimos **nominados globales entre más de 11,500 proyectos**.",
        date: "4–5 de octubre de 2025",
        role: "Co-líder de frontend · UX/UI",
        link: "https://nasaexplorer2025.vercel.app/",
        result: "1er lugar",
    },
    {
        id: "sheships",
        image: "/img4.jpeg",
        title: "SheShips",
        subtitle: "Hackathon global",
        description:
            "She Ships: **hackathon global y remoto de 48 horas** por el 8M, para que mujeres y creadores multidisciplinarios construyan y publiquen algo real. **Desarrollamos Mujeres en STEM**, con red social, test vocacional y contenido inspirador.",
        date: "6–8 de marzo de 2026",
        role: "Diseño UX/UI · Desarrollo Full-Stack",
        link: "https://mas-mujeres-stem.vercel.app/home",
    },
    {
        id: "coder-bloom-first",
        link: "https://coderbloom.com/",
        image: "/img5.jpeg",
        focus: "center 25%",
        title: "Coder Bloom",
        subtitle: "Programación competitiva",
        description:
            "**Primer lugar, categoría principiante,** en el concurso de programación competitiva de Coder Bloom 2025: resolución de algoritmos.",
        date: "Abril 2025",
        role: "Participante",
        result: "1er lugar",
    },
    {
        id: "mexihc-2026",
        image: "/img6.jpeg",
        title: "MexIHC 2026",
        subtitle: "Presentación del artículo",
        description:
            "Día de la presentación del artículo sobre Stilo, del que **soy coautora**, en la 11.ª Conferencia Mexicana de Interacción Humano-Computadora, en Ensenada, B.C.",
        date: "Octubre 2026",
        role: "Coautora",
    },
];

export type GalleryText = {
    title: string;
    subtitle: string;
    description: string;
    role?: string;
    result?: string;
    date?: string;
};

export const galleryEn: Record<string, GalleryText> = {
    icpc: {
        title: "ICPC",
        subtitle: "Competitive programming",
        description:
            "Participation in the International Collegiate Programming Contest: solving **algorithm and data structure problems** as a team under pressure. We placed **235th out of 749 registered teams** in the **2025 ICPC Gran Premio de Mexico**.",
        date: "April 24 – October 31, 2025",
        role: "Programming team",
    },
    "nasa-space-apps": {
        title: "NASA Space Apps",
        subtitle: "Global hackathon",
        description:
            "NASA's global hackathon, 2025 edition 'Learn, Launch, Lead', held in 167 countries and territories. We won **first place among 16 local teams** with NASA Explorer, for the 'Build a Space Biology Knowledge Engine' challenge. **I co-led the frontend** and co-designed the prototypes. We were also named a **Global Nominee among more than 11,500 projects**.",
        date: "October 4–5, 2025",
        role: "Frontend co-lead · UX/UI",
        result: "1st place",
    },
    sheships: {
        title: "SheShips",
        subtitle: "Global hackathon",
        description:
            "She Ships: a **48-hour remote global hackathon** for International Women's Day, where women and multidisciplinary creators build and publish something real. **We built Women in STEM**, with a social network, a vocational test, and inspiring content.",
        date: "March 6–8, 2026",
        role: "UX/UI Design · Full-Stack Development",
    },
    "coder-bloom-first": {
        title: "Coder Bloom",
        subtitle: "Competitive programming",
        description:
            "**First place, beginner category,** in the Coder Bloom 2025 competitive programming contest: algorithm problem solving.",
        date: "April 2025",
        role: "Participant",
        result: "1st place",
    },
    "mexihc-2026": {
        title: "MexIHC 2026",
        subtitle: "Paper presentation",
        description:
            "The day we presented the paper about Stilo, **which I co-authored**, at the 11th Mexican International Conference on Human-Computer Interaction in Ensenada, B.C.",
        role: "Co-author",
        date: "October 2026",
    },
};

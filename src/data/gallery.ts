export type GalleryEvent = {
    id: string;
    image: string;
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
        subtitle: "Competencia de programación",
        description:
            "Participación en el International Collegiate Programming Contest: resolución de problemas de algoritmos y estructuras de datos en equipo y bajo presión.",
        role: "Equipo de programación",
    },
    {
        id: "coder-bloom",
        image: "/img2.jpeg",
        title: "Coder Bloom",
        subtitle: "Hackathon y comunidad",
        description:
            "Hackathon y comunidad para mujeres en tecnología, con mentorías, retos de desarrollo y espacios de colaboración.",
        role: "Participante",
    },
    {
        id: "nasa-space-apps",
        image: "/img3.jpeg",
        title: "NASA Space Apps",
        subtitle: "Hackathon global de la NASA",
        description:
            "Hackathon internacional de la NASA para resolver retos con datos abiertos. Nuestro equipo obtuvo el primer lugar.",
        role: "Diseño UX/UI · Frontend",
        result: "1er lugar",
    },
    {
        id: "sheships",
        image: "/img4.jpeg",
        title: "SheShips",
        subtitle: "Comunidad de mujeres en tech",
        description:
            "Proyecto y comunidad enfocados en impulsar la participación femenina en tecnología mediante contenido, actividades y una red de apoyo.",
        role: "Diseño & desarrollo",
    },
    {
        id: "coder-bloom-first",
        image: "/img5.jpeg",
        title: "Coder Bloom",
        subtitle: "Hackathon · Primer lugar",
        description:
            "Primer lugar en el hackathon de Coder Bloom, colaborando en el diseño y desarrollo de una solución para el reto.",
        role: "Participante",
        result: "1er lugar",
    },
    {
        id: "mexihc-2026",
        image: "/img6.jpeg",
        title: "MexIHC 2026",
        subtitle: "Presentación del artículo",
        description:
            "Día de la presentación del artículo sobre Stilo, del que soy coautora, en la 11.ª Conferencia Mexicana de Interacción Humano-Computadora, en Ensenada, B.C.",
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
        subtitle: "Programming competition",
        description:
            "Participation in the International Collegiate Programming Contest: solving algorithm and data structure problems as a team under pressure.",
        role: "Programming team",
    },
    "coder-bloom": {
        title: "Coder Bloom",
        subtitle: "Hackathon & community",
        description:
            "A hackathon and community for women in tech, with mentoring, development challenges, and collaboration spaces.",
        role: "Participant",
    },
    "nasa-space-apps": {
        title: "NASA Space Apps",
        subtitle: "NASA global hackathon",
        description:
            "An international NASA hackathon to solve challenges with open data. Our team won first place.",
        role: "UX/UI Design · Frontend",
        result: "1st place",
    },
    sheships: {
        title: "SheShips",
        subtitle: "Women in tech community",
        description:
            "A project and community focused on boosting women's participation in technology through content, activities, and a support network.",
        role: "Design & development",
    },
    "coder-bloom-first": {
        title: "Coder Bloom",
        subtitle: "Hackathon · First place",
        description:
            "First place at the Coder Bloom hackathon, collaborating on the design and development of a solution for the challenge.",
        role: "Participant",
        result: "1st place",
    },
    "mexihc-2026": {
        title: "MexIHC 2026",
        subtitle: "Paper presentation",
        description:
            "The day we presented the paper about Stilo, which I co-authored, at the 11th Mexican International Conference on Human-Computer Interaction in Ensenada, B.C.",
        role: "Co-author",
        date: "October 2026",
    },
};

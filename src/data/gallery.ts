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
];

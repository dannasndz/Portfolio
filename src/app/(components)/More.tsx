'use client'
import CircularGallery from '@/components/CircularGallery'
import SplitText from '@/components/SplitText'
import WindowFrame from '@/components/WindowFrame'
import MonoLabel from '@/components/MonoLabel'
import StatusChip from '@/components/StatusChip'
import Reveal from '@/components/Reveal'
import Flower from '@/components/Flower'
import GalleryModal from '@/components/GalleryModal'
import Image from 'next/image'
import { useTheme } from 'next-themes'
import { useCallback, useMemo, useState, useSyncExternalStore } from 'react'
import { galleryEvents, galleryEn, type GalleryEvent } from '@/data/gallery'
import { useLang, useT, type Lang } from '@/lib/i18n'

const subscribe = () => () => {};
const useMounted = () => useSyncExternalStore(subscribe, () => true, () => false);

type Highlight = {
    title: string;
    org?: string;
    meta?: string;
    text?: string;
    items?: string[];
};

const highlights: Record<Lang, Highlight[]> = {
    en: [
        {
            title: "Software Engineering and Emerging Technologies",
            org: "Universidad Autónoma de Baja California",
            meta: "Graduate · Aug 2022 – May 2026 · Ensenada, B.C., Mexico",
        },
        {
            title: "Systems Analyst",
            org: "Universidad Autónoma de Baja California",
            meta: "Internship contract · Feb 2025 – May 2026 · 1 yr 4 mo · Ensenada, B.C., Mexico · Hybrid",
            items: [
                "Gathering and analysis of functional requirements for the development of institutional systems.",
                "High-fidelity prototypes and UML diagrams to define user flows.",
                "Technical documentation to ensure traceability and maintenance.",
            ],
        },
       
    ],
    es: [
        {
            title: "Ingeniería en Software y Tecnologías Emergentes",
            org: "Universidad Autónoma de Baja California",
            meta: "Egresada · ago. 2022 – may. 2026 · Ensenada, B.C., México",
        },
        {
            title: "Analista de Sistemas",
            org: "Universidad Autónoma de Baja California",
            meta: "Contrato de prácticas · feb. 2025 – may. 2026 · 1 año 4 meses · Ensenada, B.C., México · Híbrido",
            items: [
                "Levantamiento y análisis de requerimientos funcionales para el desarrollo de sistemas institucionales.",
                "Diseño de prototipos de alta fidelidad y diagramas UML para definir flujos de usuario.",
                "Elaboración de documentación técnica para asegurar la trazabilidad y mantenimiento.",
            ],
        },
       
    ],
}

const splitProps = {
    tag: "span" as const,
    delay: 45,
    duration: 1.15,
    ease: "power3.out",
    splitType: "chars" as const,
    from: { opacity: 0, y: 40 },
    to: { opacity: 1, y: 0 },
    threshold: 0.1,
    rootMargin: "-100px",
    textAlign: "left" as const,
}

export default function More() {
    const { resolvedTheme } = useTheme()
    const mounted = useMounted()
    const tr = useT()
    const lang = useLang()
    const galleryTextColor = mounted && resolvedTheme === 'dark' ? '#f0a3b8' : '#c2185b'
    const [selectedEvent, setSelectedEvent] = useState<GalleryEvent | null>(null)

    const skills = [
        tr("Analysis & design", "Análisis & diseño"),
        "React",
        "Next.js",
        "TypeScript",
        "UX / UI",
        "Figma",
    ]

    const galleryItems = useMemo(
        () =>
            galleryEvents.map((event) => {
                const localized = lang === "en" ? { ...event, ...galleryEn[event.id] } : event
                return {
                    image: event.image,
                    text: localized.result
                        ? `${localized.title} · ${localized.result}`
                        : localized.title,
                }
            }),
        [lang]
    )

    const handleItemClick = useCallback((index: number) => {
        setSelectedEvent(galleryEvents[index] ?? null)
    }, [])
    const handleClose = useCallback(() => setSelectedEvent(null), [])

    return (
        <section
            id="about"
            className="relative overflow-hidden bg-background px-6 py-20 sm:px-10 sm:py-28 lg:px-8">
            <div
                aria-hidden="true"
                className="drift pointer-events-none absolute -left-24 top-24 h-[40vh] w-[34vw] rounded-full bg-lilac/12 blur-[140px]"
            />

            <Image
                src="/Lirio.png"
                alt=""
                aria-hidden="true"
                width={1007}
                height={977}
                loading="eager"
                className="pointer-events-none absolute -right-14 top-16 z-0 w-[34vw] max-w-[320px] opacity-[0.08]"
            />
            <Flower className="twinkle pointer-events-none absolute right-8 top-24 z-0 h-8 w-8 text-primary/50" />

            <div className="relative mx-auto max-w-6xl">
                <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
                    <div className="lg:col-span-7">
                        <Reveal>
                            <MonoLabel className="mb-5">{tr("About me", "Sobre mí")}</MonoLabel>

                            <h2 key={lang} className="text-[2.2rem] font-black leading-[1.02] tracking-tight text-foreground sm:text-[3rem] md:text-[3.6rem] lg:text-[3.4rem]">
                                <SplitText text={tr("Hi, I'm", "Hola, soy")} className="text-foreground" {...splitProps} />
                                <br />
                                <SplitText
                                    text="Danna"
                                    className="font-serif font-medium italic text-primary"
                                    {...splitProps}
                                />
                                <SplitText text=" Sandez" className="text-foreground" {...splitProps} />
                            </h2>

                            <p className="mt-6 max-w-md text-[0.92rem] leading-relaxed text-foreground/60 sm:text-base">
                                <strong className="font-semibold text-foreground">{tr("Software Engineer", "Ingeniera en Software")}</strong>{" "}
                                {tr("with", "con")}{" "}
                                <strong className="font-semibold text-foreground">{tr("over a year of experience", "más de un año de experiencia")}</strong>{" "}
                                {tr("in analysis and design, I have developed web and mobile systems", "en análisis y diseño, he desarrollado sistemas web y móviles")}{" "}
                                <strong className="font-semibold text-foreground">end-to-end</strong>.{" "}
                                {tr("What I enjoy most about my career is understanding how people think and what they need when using a system, which is why I also have a strong interest in", "Y lo que más me gusta de mi carrera es entender cómo piensan y qué necesitan las personas que usan un sistema, es por eso que también tengo un gran interés en")}{" "}
                                <strong className="font-semibold text-primary">{tr("usability evaluation", "evaluación de usabilidad")}</strong>.
                            </p>
                            <p className="mt-4 max-w-md text-[0.92rem] leading-relaxed text-foreground/60 sm:text-base">
                                {tr("Outside of work, I love participating in", "Fuera del trabajo, me encanta participar en")}{" "}
                                <strong className="font-semibold text-foreground">{tr("hackathons and competitive programming contests", "hackatones y concursos de programación competitiva")}</strong>
                                {tr(": they are a great challenge for solving complex problems and keep learning.", ": son un buen reto para resolver problemas complejos y seguir aprendiendo.")}
                            </p>

                            <div className="mt-8 flex flex-wrap gap-2">
                                {skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-foreground/55 transition-colors duration-200 hover:border-primary/40 hover:text-primary"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </Reveal>
                    </div>

                    <div className="lg:col-span-5">
                        <Reveal delay={0.1}>
                            <div className="relative mx-auto w-full max-w-sm">
                                <div
                                    aria-hidden="true"
                                    className="absolute -inset-2 rotate-[-1.5deg] rounded-[2.25rem] bg-secondary/40"
                                />
                                <div className="relative rounded-[2rem] bg-surface p-2 shadow-[0_30px_70px_-40px_rgba(42,28,34,0.5)]">
                                    <div className="overflow-hidden rounded-[1.6rem]">
                                        <Image
                                            src="/me-2026.jpeg"
                                            alt="Danna Sandez"
                                            width={480}
                                            height={560}
                                            loading="eager"
                                            className="h-[24rem] w-full object-cover object-top sm:h-[28rem]"
                                        />
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>

                <Reveal className="mt-12" delay={0.12}>
                    <WindowFrame
                        title={tr("Career", "Trayectoria")}
                        right={<StatusChip tone="lilac">{tr("ongoing", "en curso")}</StatusChip>}
                        bodyClassName="divide-y divide-line/70"
                    >
                        {highlights[lang].map((item) => (
                            <div
                                key={item.title}
                                className="group flex gap-5 px-5 py-6 transition-colors duration-200 hover:bg-foreground/[0.02] sm:gap-7 sm:px-6"
                            >
                                <Flower className="mt-0.5 h-5 w-5 shrink-0 text-primary/50 transition-colors duration-300 group-hover:text-primary" />
                                <div>
                                    <h3 className="text-base font-bold tracking-tight text-foreground sm:text-lg">
                                        {item.title}
                                    </h3>
                                    {item.org && (
                                        <p className="mt-0.5 text-[0.82rem] font-semibold text-foreground/70">
                                            {item.org}
                                        </p>
                                    )}
                                    {item.meta && (
                                        <p className="mt-1 text-[0.68rem] font-medium uppercase tracking-[0.1em] text-foreground/40">
                                            {item.meta}
                                        </p>
                                    )}
                                    {item.text && (
                                        <p className="mt-2 text-[0.88rem] leading-relaxed text-foreground/55 sm:text-[0.92rem]">
                                            {item.text}
                                        </p>
                                    )}
                                    {item.items && (
                                        <ul className="mt-2 list-disc space-y-1 pl-4 text-[0.85rem] leading-relaxed text-foreground/55 marker:text-primary/60">
                                            {item.items.map((bullet) => (
                                                <li key={bullet}>{bullet}</li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>
                        ))}
                    </WindowFrame>
                </Reveal>
            </div>

            <Reveal className="relative mx-auto mt-16 max-w-6xl sm:mt-20" delay={0.1}>
                <WindowFrame
                    title={tr("Gallery", "Galería")}
                    right={
                        <span className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-foreground/40">
                            {tr("drag to explore", "desliza para explorar")}
                        </span>
                    }
                >
                    <div className="relative h-[46vh] min-h-[320px] max-h-[560px] lg:h-[600px]">
                        <CircularGallery
                            items={galleryItems}
                            bend={1}
                            textColor={galleryTextColor}
                            borderRadius={0.05}
                            scrollEase={0.05}
                            scrollSpeed={2}
                            font="italic 600 28px Playfair Display"
                            onItemClick={handleItemClick}
                        />
                    </div>
                </WindowFrame>
            </Reveal>

            <GalleryModal event={selectedEvent} onClose={handleClose} />
        </section>
    )
}

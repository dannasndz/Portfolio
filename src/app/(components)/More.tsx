'use client'
import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "motion/react";
import Blossom, { herbarium } from "@/components/herbarium/Blossom";
import PlateHeading from "@/components/herbarium/PlateHeading";
import Seal from "@/components/herbarium/Seal";
import Tape from "@/components/herbarium/Tape";
import GalleryModal from "@/components/GalleryModal";
import Reveal from "@/components/Reveal";
import { galleryEvents, galleryEn, type GalleryEvent } from "@/data/gallery";
import { useLang, useT } from "@/lib/i18n";
import { rich } from "@/lib/rich";

const { cream, rose, deep, pink, blush, sage, ochre } = herbarium;

function Trajectory() {
    const tr = useT();
    const ref = useRef<HTMLOListElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
    const grow = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });

    const items = [
        {
            title: tr("Software Engineering and Emerging Technologies", "Ingeniería en Software y Tecnologías Emergentes"),
            period: tr("Aug 2022 – May 2026", "ago. 2022 – may. 2026"),
            detail: tr("Graduate · Ensenada, B.C., Mexico", "Egresada · Ensenada, B.C., México"),
            bullets: [] as string[],
            flower: { petals: 8, outer: ochre, inner: cream, heart: rose },
        },
        {
            title: tr("Software Analyst & Documentation", "Analista y Documentadora de Software"),
            period: tr("Jan 2025 – May 2026", "ene. 2025 – may. 2026"),
            detail: tr("Software Development Department · Internship · Ensenada, B.C. · Hybrid", "Departamento de Desarrollo de Sistemas · Prácticas · Ensenada, B.C. · Híbrido"),
            bullets: [
                tr("Gathered **functional requirements** through user interviews, review of existing systems, and team meetings.", "Levantamiento de **requerimientos funcionales** con entrevistas a usuarios, revisión de sistemas y reuniones con el equipo."),
                tr("User stories and **Software Requirements Specifications (SRS)** for institutional systems.", "Historias de usuario y **Especificaciones de Requerimientos (SRS)** para sistemas institucionales."),
                tr("**High-fidelity prototypes** in Figma and Axure, and UML diagrams for user flows and architecture.", "**Prototipos de alta fidelidad** en Figma y Axure, y diagramas UML de flujos y arquitectura."),
                tr("Infographics and **video tutorials** that helped end users adopt the systems.", "Infografías y **videotutoriales** para que los usuarios finales adoptaran los sistemas."),
                tr("Technical documentation to ensure **traceability and maintenance**.", "Elaboración de documentación técnica para asegurar la **trazabilidad y mantenimiento**."),
            ],
            flower: { petals: 10, outer: pink, inner: rose, heart: ochre },
        },
    ];

    return (
        <div className="mx-auto mt-28 max-w-4xl">
            <h3 className="text-center font-serif text-4xl italic text-foreground sm:text-5xl">{tr("How I grew", "Cómo he crecido")}</h3>
            <ol ref={ref} className="relative mt-12">
                <motion.span aria-hidden="true" style={{ scaleY: grow }} className="absolute bottom-0 left-[21px] top-0 w-[3px] origin-top bg-secondary" />
                {items.map((item) => (
                    <li key={item.title} className="relative pb-12 pl-16 last:pb-0">
                        <Blossom {...item.flower} size={96} whenVisible className="left-[22px] top-7 w-12" />
                        <Reveal>
                            <div className="grid gap-3 border-t border-foreground/30 pt-5 lg:grid-cols-[13rem_1fr] lg:gap-8">
                                <div className="font-mono text-[0.72rem] uppercase leading-relaxed">
                                    <p className="font-medium text-primary">{item.period}</p>
                                    <p className="mt-1 text-foreground/60">{item.detail}</p>
                                </div>
                                <div>
                                    <h4 className="font-serif text-3xl leading-tight text-foreground">{item.title}</h4>
                                    <p className="mt-1 text-sm font-semibold text-foreground/75">Universidad Autónoma de Baja California</p>
                                    {item.bullets.length > 0 && (
                                        <ul className="mt-3 list-disc space-y-1 pl-4 text-[0.92rem] leading-relaxed text-foreground/75 marker:text-primary">
                                            {item.bullets.map((bullet) => <li key={bullet}>{rich(bullet)}</li>)}
                                        </ul>
                                    )}
                                </div>
                            </div>
                        </Reveal>
                    </li>
                ))}
            </ol>
        </div>
    );
}

const tilts = [-6, 3, -2, 5, -4];

export default function More() {
    const tr = useT();
    const lang = useLang();
    const [selected, setSelected] = useState<GalleryEvent | null>(null);
    const close = useCallback(() => setSelected(null), []);

    const seeds = [
        { name: tr("Languages", "Lenguajes"), flower: { petals: 10, outer: pink, inner: rose, heart: ochre },
            items: ["TypeScript", "JavaScript", "Python", "C/C++", "Java"] },
        { name: "Frameworks", flower: { petals: 8, outer: ochre, inner: cream, heart: rose },
            items: ["React", "Next.js", "NestJS", "React Native", "Spring Boot", "Tailwind CSS", "Bootstrap"] },
        { name: tr("Databases", "Bases de datos"), flower: { petals: 12, outer: sage, inner: cream, heart: ochre },
            items: ["PostgreSQL", "SQL Server", "MySQL"] },
        { name: tr("Cloud & DevOps", "Nube y DevOps"), flower: { petals: 9, outer: blush, inner: deep, heart: cream },
            items: ["Azure", "Git", "Docker", "Vercel", "Railway"] },
        { name: tr("Analysis & UX", "Análisis y UX"), flower: { petals: 8, outer: rose, inner: pink, heart: cream },
            items: [tr("Requirements", "Requerimientos"), "SRS", "UML", "Figma", "Axure", "ISO 9241-11", "Design Thinking"] },
        { name: tr("Management", "Gestión"), flower: { petals: 12, outer: ochre, inner: cream, heart: deep },
            items: ["PMBOK", "ClickUp", "Trello", "Asana", "Slack"] },
    ];

    return (
        <section id="about" className="relative overflow-hidden border-t border-foreground/20 bg-background-secondary px-6 py-28 sm:px-10">
            <PlateHeading plate="III" label={tr("About me", "Sobre mí")} title={tr("My", "Mis")} accent={tr("roots", "raíces")} />

            <div className="mx-auto mt-20 grid max-w-6xl items-center gap-20 lg:grid-cols-[0.8fr_1.2fr]">
                <Reveal>
                    <div className="relative mx-auto w-full max-w-[340px]">
                        <Blossom petals={10} outer={pink} inner={rose} heart={ochre} size={260} whenVisible className="left-0 top-[8%] w-52" />
                        <Blossom petals={8} outer={ochre} inner={cream} heart={deep} size={200} whenVisible reverse delay={0.25} className="left-full top-[70%] z-10 w-36" />
                        <figure className="relative rotate-[-2deg] border border-foreground/25 bg-surface p-3 shadow-[0_30px_60px_-38px_rgba(35,32,28,0.7)]">
                            <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-2" />
                            <Image src="/me-2026.jpeg" alt="Danna Sandez" width={690} height={920} className="aspect-[3/4] w-full object-cover object-top" />
                            <figcaption className="flex items-baseline justify-between gap-3 px-1 pt-3">
                                <span className="font-serif text-2xl italic text-foreground">Danna Sandez</span>
                                <span className="font-mono text-[0.68rem] uppercase text-foreground/60">Ensenada, B.C.</span>
                            </figcaption>
                        </figure>
                    </div>
                </Reveal>

                <Reveal delay={0.1}>
                    <h3 className="font-serif text-5xl leading-none text-foreground sm:text-6xl">
                        {tr("Hi, I'm ", "Hola, soy ")}<em className="pr-1 text-primary">Danna</em>
                    </h3>
                    <p className="mt-6 leading-relaxed text-foreground/80">
                        {rich(tr(
                            "Software Engineer with full-stack experience and **over a year in systems analysis and design**. I have shipped web and mobile projects end-to-end. What I enjoy most about my career is understanding how people think and what they need when using a system, which is why I also have a strong interest in **usability evaluation.**",
                            "Ingeniera en Software con experiencia full-stack y **más de un año en análisis y diseño de sistemas**. He entregado proyectos web y móviles end-to-end. Lo que más me gusta de mi carrera es entender cómo piensan y qué necesitan las personas que usan un sistema, por eso también tengo un gran interés en la **evaluación de usabilidad.**"
                        ))}
                    </p>
                    <p className="mt-4 leading-relaxed text-foreground/80">
                        {rich(tr(
                            "Outside of work, I love participating in **hackathons and competitive programming contests**: they are a great challenge for solving complex problems and keep learning.",
                            "Fuera del trabajo, me encanta participar en **hackatones y concursos de programación competitiva**: son un buen reto para resolver problemas complejos y seguir aprendiendo."
                        ))}
                    </p>
                </Reveal>
            </div>

            <div className="mx-auto mt-28 max-w-6xl">
                <h3 className="text-center font-serif text-4xl italic text-foreground sm:text-5xl">{tr("What I grow with", "Con qué cultivo")}</h3>
                <ul className="mt-14 flex flex-wrap justify-center gap-6">
                    {seeds.map((seed, i) => (
                        <motion.li
                            key={seed.name}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.6, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                            className="group w-full max-w-[264px] rounded-b-md rounded-t-[132px] border border-foreground/30 bg-surface p-2 transition-colors duration-300 hover:border-primary"
                        >
                            {/* A greenhouse window, with the flower under the arch */}
                            <div className="flex h-full flex-col items-center rounded-b-sm rounded-t-[124px] border border-foreground/15 px-3 pb-7 pt-6 text-center">
                                {/* The flower stays still until the pointer is over its card */}
                                <div className="relative h-20 w-20 [&_.herb-spin]:![animation-play-state:paused] group-hover:[&_.herb-spin]:![animation-play-state:running]">
                                    <Blossom {...seed.flower} size={120} className="left-1/2 top-1/2 w-full" />
                                </div>
                                <h4 className="mt-3 font-serif text-2xl italic leading-tight text-foreground">{seed.name}</h4>
                                <span aria-hidden="true" className="mt-3 h-px w-10 bg-primary transition-all duration-300 group-hover:w-24" />
                                <ul className="mt-4 flex flex-wrap justify-center gap-x-2 gap-y-1 text-[0.9rem] leading-relaxed text-foreground/80">
                                    {seed.items.map((item, j) => (
                                        <li key={item} className="flex items-center gap-2 whitespace-nowrap">
                                            {item}
                                            {j < seed.items.length - 1 && <span aria-hidden="true" className="text-primary">·</span>}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.li>
                    ))}
                </ul>
            </div>

            <Trajectory />

            <div className="mx-auto mt-28 max-w-6xl">
                <PlateHeading
                    plate="IV"
                    label={tr("Gallery", "Galería")}
                    title={tr("My", "Mi")}
                    accent={tr("herbarium", "herbario")}
                    text={tr("Moments I keep pressed between pages. Tap one to open it.", "Momentos que guardo prensados entre páginas. Toca uno para abrirlo.")}
                />
                <ul className="mt-16 flex flex-wrap items-start justify-center gap-x-6 gap-y-12">
                    {galleryEvents.map((event, i) => {
                        const copy = lang === "en" ? { ...event, ...galleryEn[event.id] } : event;
                        return (
                            <motion.li
                                key={event.id}
                                initial={{ opacity: 0, y: 80, rotate: 0 }}
                                whileInView={{ opacity: 1, y: 0, rotate: tilts[i % tilts.length] }}
                                whileHover={{ rotate: 0, scale: 1.08, y: -12, zIndex: 10 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ type: "spring", stiffness: 110, damping: 14 }}
                                className="relative w-[240px]"
                            >
                                <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-3" />
                                <button type="button" onClick={() => setSelected(event)} className="block w-full cursor-pointer border border-[#23201c]/25 bg-[#fbf7ee] p-3 pb-4 text-left shadow-[0_28px_44px_-28px_rgba(35,32,28,0.8)]">
                                    <span className="relative block aspect-[4/5] overflow-hidden">
                                        <Image src={event.image} alt={copy.title} fill sizes="240px" className="object-cover" style={{ objectPosition: event.focus }} />
                                    </span>
                                    {copy.result && <Seal label={copy.result} className="-right-4 top-4 h-20 w-20 bg-[#fbf7ee]/95 text-[0.6rem] border-[#b0245a] text-[#b0245a]" />}
                                    <span className="mt-3 flex items-baseline justify-between gap-2">
                                        <span className="font-serif text-xl italic text-[#23201c]">{copy.title}</span>
                                        <span className="shrink-0 font-mono text-[0.62rem] uppercase text-[#23201c]/55">Fig. {i + 1}</span>
                                    </span>
                                    <span className="mt-0.5 block font-mono text-[0.62rem] font-medium uppercase text-[#b0245a]">
                                        {copy.subtitle}
                                    </span>
                                </button>
                            </motion.li>
                        );
                    })}
                </ul>
            </div>

            <GalleryModal event={selected} onClose={close} />
        </section>
    );
}

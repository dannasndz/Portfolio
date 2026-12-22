'use client'
import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "motion/react";
import Bloom from "@/components/night/Bloom";
import Heading from "@/components/night/Heading";
import GalleryModal from "@/components/GalleryModal";
import Flower from "@/components/Flower";
import Leaf from "@/components/Leaf";
import Reveal from "@/components/Reveal";
import { galleryEvents, galleryEn, type GalleryEvent } from "@/data/gallery";
import { useLang, useT } from "@/lib/i18n";

function Trajectory() {
    const tr = useT();
    const ref = useRef<HTMLOListElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
    const grow = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });

    const items = [
        {
            title: tr("Software Engineering and Emerging Technologies", "Ingeniería en Software y Tecnologías Emergentes"),
            meta: tr("Graduate · Aug 2022 – May 2026 · Ensenada, B.C., Mexico", "Egresada · ago. 2022 – may. 2026 · Ensenada, B.C., México"),
            bullets: [] as string[],
        },
        {
            title: tr("Systems Analyst", "Analista de Sistemas"),
            meta: tr("Internship contract · Feb 2025 – May 2026 · 1 yr 4 mo · Hybrid", "Contrato de prácticas · feb. 2025 – may. 2026 · 1 año 4 meses · Híbrido"),
            bullets: [
                tr("Gathering and analysis of functional requirements for the development of institutional systems.", "Levantamiento y análisis de requerimientos funcionales para el desarrollo de sistemas institucionales."),
                tr("High-fidelity prototypes and UML diagrams to define user flows.", "Diseño de prototipos de alta fidelidad y diagramas UML para definir flujos de usuario."),
                tr("Technical documentation to ensure traceability and maintenance.", "Elaboración de documentación técnica para asegurar la trazabilidad y mantenimiento."),
            ],
        },
    ];

    return (
        <div className="mx-auto mt-28 max-w-3xl">
            <h3 className="text-center font-serif text-3xl italic text-foreground">{tr("How I grew", "Cómo he crecido")}</h3>
            <ol ref={ref} className="relative mt-12 space-y-10 pl-16">
                <motion.span aria-hidden="true" style={{ scaleY: grow }} className="absolute bottom-0 left-5 top-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-secondary via-secondary to-primary" />
                {items.map((item) => (
                    <li key={item.title} className="relative">
                        <motion.span
                            aria-hidden="true"
                            initial={{ scale: 0, rotate: -120 }}
                            whileInView={{ scale: 1, rotate: 0 }}
                            viewport={{ once: true, amount: 1 }}
                            transition={{ type: "spring", stiffness: 120, damping: 12 }}
                            className="absolute -left-16 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface"
                        >
                            <Flower className="h-6 w-6" />
                            <Leaf className="absolute -right-5 top-6 h-5 w-5 rotate-45 text-secondary/70" />
                        </motion.span>
                        <Reveal>
                            <div className="rounded-3xl border border-line bg-surface/70 p-6 backdrop-blur transition-colors hover:border-primary/40">
                                <h4 className="text-lg font-bold text-foreground">{item.title}</h4>
                                <p className="mt-1 text-[0.82rem] font-semibold text-foreground/70">Universidad Autónoma de Baja California</p>
                                <p className="mt-2 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-secondary">{item.meta}</p>
                                {item.bullets.length > 0 && (
                                    <ul className="mt-3 list-disc space-y-1 pl-4 text-[0.88rem] leading-relaxed text-foreground/60 marker:text-primary">
                                        {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                                    </ul>
                                )}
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

    const skills = [tr("Analysis & design", "Análisis & diseño"), "React", "Next.js", "TypeScript", "UX / UI", "Figma"];

    return (
        <section id="about" className="night-sky relative overflow-hidden px-6 py-28 sm:px-10">
            <Heading eyebrow={tr("About me", "Sobre mí")} title={tr("My", "Mis")} accent={tr("roots", "raíces")} />

            <div className="mx-auto mt-20 grid max-w-6xl items-center gap-20 lg:grid-cols-2">
                <Reveal>
                    <div className="relative mx-auto w-full max-w-[360px]">
                        <Bloom variant="lotus" tone="lilac" className="absolute -left-20 -top-16 w-48 opacity-80" />
                        <Bloom variant="daisy" tone="gold" className="absolute -bottom-14 -right-14 z-10 w-36" />
                        <div aria-hidden="true" className="orbit absolute -inset-7 rounded-t-[999px] rounded-b-[3rem] border border-dashed border-secondary/40" />
                        <div className="relative overflow-hidden rounded-b-[2.5rem] rounded-t-[999px] border border-line bg-surface p-2">
                            <Image src="/me-2026.jpeg" alt="Danna Sandez" width={690} height={920} className="aspect-[3/4] w-full rounded-b-[2rem] rounded-t-[999px] object-cover object-top" />
                        </div>
                    </div>
                </Reveal>

                <Reveal delay={0.1}>
                    <h3 className="font-serif text-4xl font-light text-foreground sm:text-5xl">
                        {tr("Hi, I'm ", "Hola, soy ")}<em className="text-glam pr-1">Danna</em>
                    </h3>
                    <p className="mt-6 leading-relaxed text-foreground/65">
                        {tr(
                            "Software Engineer with over a year of experience in analysis and design. I have developed web and mobile systems end-to-end. What I enjoy most about my career is understanding how people think and what they need when using a system, which is why I also have a strong interest in usability evaluation.",
                            "Ingeniera en Software con más de un año de experiencia en análisis y diseño. He desarrollado sistemas web y móviles end-to-end. Lo que más me gusta de mi carrera es entender cómo piensan y qué necesitan las personas que usan un sistema, por eso también tengo un gran interés en la evaluación de usabilidad."
                        )}
                    </p>
                    <p className="mt-4 leading-relaxed text-foreground/65">
                        {tr(
                            "Outside of work, I love participating in hackathons and competitive programming contests: they are a great challenge for solving complex problems and keep learning.",
                            "Fuera del trabajo, me encanta participar en hackatones y concursos de programación competitiva: son un buen reto para resolver problemas complejos y seguir aprendiendo."
                        )}
                    </p>
                    <ul className="mt-8 flex flex-wrap gap-2.5">
                        {skills.map((skill) => (
                            <li key={skill} className="group flex items-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-foreground/70 transition-all hover:-translate-y-1 hover:border-primary/60 hover:text-primary">
                                <Flower className="h-3 w-3 transition-transform duration-500 group-hover:rotate-180" />
                                {skill}
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </div>

            <Trajectory />

            <div className="mx-auto mt-28 max-w-6xl">
                <Heading
                    eyebrow={tr("Gallery", "Galería")}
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
                                <span aria-hidden="true" className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-3 bg-accent/50 backdrop-blur-sm" />
                                <button type="button" onClick={() => setSelected(event)} className="block w-full cursor-pointer rounded-md bg-[#f7f0e3] p-3 pb-4 text-left shadow-[0_30px_50px_-25px_rgba(0,0,0,0.7)]">
                                    <span className="relative block aspect-[4/5] overflow-hidden rounded-sm">
                                        <Image src={event.image} alt={copy.title} fill sizes="240px" className="object-cover" />
                                    </span>
                                    <span className="mt-3 block font-serif text-lg italic text-[#2b1d20]">{copy.title}</span>
                                    <span className="mt-0.5 block text-[0.58rem] font-bold uppercase tracking-[0.14em] text-[#8a5566]">
                                        {copy.result ?? copy.subtitle}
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

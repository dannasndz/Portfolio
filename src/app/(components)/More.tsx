'use client'
import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "motion/react";
import Blossom, { herbarium } from "@/components/herbarium/Blossom";
import PlateHeading from "@/components/herbarium/PlateHeading";
import Tape from "@/components/herbarium/Tape";
import GalleryModal from "@/components/GalleryModal";
import Reveal from "@/components/Reveal";
import { galleryEvents, galleryEn, type GalleryEvent } from "@/data/gallery";
import { useLang, useT } from "@/lib/i18n";

const { cream, rose, deep, pink, ochre } = herbarium;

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
            title: tr("Systems Analyst", "Analista de Sistemas"),
            period: tr("Feb 2025 – May 2026", "feb. 2025 – may. 2026"),
            detail: tr("Internship contract · 1 yr 4 mo · Ensenada, B.C. · Hybrid", "Contrato de prácticas · 1 año 4 meses · Ensenada, B.C. · Híbrido"),
            bullets: [
                tr("Gathering and analysis of functional requirements for the development of institutional systems.", "Levantamiento y análisis de requerimientos funcionales para el desarrollo de sistemas institucionales."),
                tr("High-fidelity prototypes and UML diagrams to define user flows.", "Diseño de prototipos de alta fidelidad y diagramas UML para definir flujos de usuario."),
                tr("Technical documentation to ensure traceability and maintenance.", "Elaboración de documentación técnica para asegurar la trazabilidad y mantenimiento."),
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
                                            {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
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

    const skills = [tr("Analysis & design", "Análisis & diseño"), "React", "Next.js", "TypeScript", "UX / UI", "Figma"];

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
                        {tr(
                            "Software Engineer with over a year of experience in analysis and design. I have developed web and mobile systems end-to-end. What I enjoy most about my career is understanding how people think and what they need when using a system, which is why I also have a strong interest in usability evaluation.",
                            "Ingeniera en Software con más de un año de experiencia en análisis y diseño. He desarrollado sistemas web y móviles end-to-end. Lo que más me gusta de mi carrera es entender cómo piensan y qué necesitan las personas que usan un sistema, por eso también tengo un gran interés en la evaluación de usabilidad."
                        )}
                    </p>
                    <p className="mt-4 leading-relaxed text-foreground/80">
                        {tr(
                            "Outside of work, I love participating in hackathons and competitive programming contests: they are a great challenge for solving complex problems and keep learning.",
                            "Fuera del trabajo, me encanta participar en hackatones y concursos de programación competitiva: son un buen reto para resolver problemas complejos y seguir aprendiendo."
                        )}
                    </p>
                    <ol className="mt-8 grid border-t border-foreground/30 sm:grid-cols-2 sm:gap-x-8">
                        {skills.map((skill, i) => (
                            <li key={skill} className="group flex items-baseline gap-4 border-b border-foreground/20 py-3">
                                <span className="font-mono text-[0.68rem] text-primary">N.º 0{i + 1}</span>
                                <span className="font-serif text-2xl text-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:italic group-hover:text-primary">{skill}</span>
                            </li>
                        ))}
                    </ol>
                </Reveal>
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
                                        <Image src={event.image} alt={copy.title} fill sizes="240px" className="object-cover" />
                                    </span>
                                    <span className="mt-3 flex items-baseline justify-between gap-2">
                                        <span className="font-serif text-xl italic text-[#23201c]">{copy.title}</span>
                                        <span className="shrink-0 font-mono text-[0.62rem] uppercase text-[#23201c]/55">Fig. {i + 1}</span>
                                    </span>
                                    <span className="mt-0.5 block font-mono text-[0.62rem] font-medium uppercase text-[#b0245a]">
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

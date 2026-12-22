'use client'
import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Blossom, { herbarium, type BlossomProps } from "@/components/herbarium/Blossom";
import PlateHeading from "@/components/herbarium/PlateHeading";
import Seal from "@/components/herbarium/Seal";
import Tape from "@/components/herbarium/Tape";
import { inkButton, outlineButton } from "@/components/herbarium/styles";
import { useLang, useT } from "@/lib/i18n";
import { rich } from "@/lib/rich";
import { projects, projectsEn, type Project, type ProjectAccent } from "@/data/projects";

const { cream, rose, deep, pink, blush, sage, ochre } = herbarium;

type Flower = Pick<BlossomProps, "petals" | "outer" | "inner" | "heart">;

const species: Record<ProjectAccent, Flower & { text: string }> = {
    rose: { petals: 10, outer: pink, inner: rose, heart: ochre, text: "text-primary" },
    sage: { petals: 12, outer: sage, inner: cream, heart: ochre, text: "text-secondary" },
    gold: { petals: 8, outer: ochre, inner: cream, heart: deep, text: "text-accent" },
    lilac: { petals: 9, outer: blush, inner: deep, heart: cream, text: "text-lilac" },
};

// Keep in step with the `lg:[@media(min-height:880px)]:sticky` class below.
const STACK_QUERY = "(min-width: 1024px) and (min-height: 880px)";

function useStacked() {
    return useSyncExternalStore(
        (notify) => {
            const media = window.matchMedia(STACK_QUERY);
            media.addEventListener("change", notify);
            return () => media.removeEventListener("change", notify);
        },
        () => window.matchMedia(STACK_QUERY).matches,
        () => false
    );
}

/** The pressed plant: a stem that draws itself and the project's own flower. */
function Plant({ flower }: { flower: Flower }) {
    const draw = {
        initial: { pathLength: 0 },
        whileInView: { pathLength: 1 },
        viewport: { once: true },
        transition: { duration: 1.4, ease: "easeOut" as const },
    };

    return (
        <div className="relative h-[320px] sm:h-[400px]">
            <svg viewBox="0 0 200 300" aria-hidden="true" className="absolute bottom-0 left-1/2 h-[68%] -translate-x-1/2 overflow-visible">
                <motion.path {...draw} d="M100 300 C86 220 118 130 100 0" fill="none" stroke={sage} strokeWidth="5" strokeLinecap="round" />
                <g fill={sage} stroke={herbarium.ink} strokeOpacity="0.6">
                    <path d="M99 232 C50 232 22 206 14 170 C62 170 96 196 99 232Z" />
                    <path d="M103 176 C146 172 178 146 188 108 C142 110 108 138 103 176Z" />
                </g>
            </svg>
            <Blossom {...flower} size={300} whenVisible className="left-1/2 top-[38%] w-[240px] sm:w-[290px]" />
        </div>
    );
}

interface SheetProps {
    project: Project;
    index: number;
    progress: MotionValue<number>;
    stacked: boolean;
}

function Sheet({ project, index, progress, stacked }: SheetProps) {
    const tr = useT();
    const lang = useLang();
    const copy = lang === "en" ? { ...project, ...projectsEn[project.slug] } : project;
    const total = projects.length;
    const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.035]);
    const { text, ...flower } = species[project.accent];
    const number = `0${index + 1}`;

    const record = [
        { term: tr("Role", "Participación"), value: copy.role },
        { term: tr("Tools", "Herramientas"), value: copy.stack.join(" · ") },
    ];

    return (
        <li className="lg:[@media(min-height:880px)]:sticky" style={{ top: `${92 + index * 22}px` }}>
            <motion.article
                style={{ scale: stacked ? scale : 1, transformOrigin: "top center" }}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="border border-foreground/25 bg-surface p-3 shadow-[0_-18px_50px_-36px_rgba(35,32,28,0.7)]"
            >
                <div className="grid gap-8 border border-foreground/15 p-5 sm:p-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
                    <figure className={`relative flex flex-col justify-between border-foreground/15 ${index % 2 ? "lg:order-2 lg:border-l lg:pl-10" : "lg:border-r lg:pr-10"}`}>
                        <Tape className={index % 2 ? "-right-4 -top-4 rotate-[24deg]" : "-left-4 -top-4 -rotate-[24deg]"} />
                        {copy.image ? (
                            <div className="flex min-h-[320px] flex-1 items-center py-6 sm:min-h-[400px]">
                                <Image
                                    src={copy.image}
                                    alt={tr(`${copy.title} preview`, `Vista previa de ${copy.title}`)}
                                    width={1200}
                                    height={630}
                                    sizes="(min-width: 1024px) 420px, 90vw"
                                    className="h-auto w-full -rotate-2 border border-foreground/20 shadow-[0_18px_36px_-24px_rgba(35,32,28,0.8)]"
                                />
                            </div>
                        ) : (
                            <Plant flower={flower} />
                        )}
                        <figcaption className="mt-4 flex items-baseline justify-between gap-3 border-t border-foreground/20 pt-3">
                            <span className="font-serif text-xl italic text-foreground">{tr("Bloom", "Flor")} N.º {number}</span>
                            <span className="font-mono text-[0.68rem] uppercase text-foreground/60">Col. D. Sandez · {copy.year}</span>
                        </figcaption>
                        {copy.highlight && (
                            <Seal label={copy.highlight} className="right-0 top-0 lg:right-4" />
                        )}
                    </figure>

                    <div className="flex flex-col justify-center">
                        <p className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.12em] text-foreground/60">{copy.category}</p>
                        <h3 className="mt-3 font-serif text-5xl leading-none text-foreground sm:text-6xl">{copy.title}</h3>
                        <p className={`mt-2 font-serif text-2xl italic ${text}`}>{copy.tagline}</p>
                        <p className="mt-4 text-[0.95rem] leading-relaxed text-foreground/75">{rich(copy.description)}</p>
                        <ul className="mt-4 flex flex-wrap gap-2">
                            {copy.points.map((point) => (
                                <li key={point} className="rounded-full border border-primary/40 px-3 py-1 font-mono text-[0.68rem] uppercase text-primary">{point}</li>
                            ))}
                        </ul>
                        <dl className="mt-6 border-t border-foreground/20">
                            {record.map((row) => (
                                <div key={row.term} className="grid gap-1 border-b border-foreground/20 py-2.5 sm:grid-cols-[9rem_1fr]">
                                    <dt className="font-mono text-[0.68rem] uppercase text-primary">{row.term}</dt>
                                    <dd className="text-sm text-foreground/80">{row.value}</dd>
                                </div>
                            ))}
                        </dl>
                        {copy.publication && (
                            <div className="mt-4 border border-primary/40 p-4">
                                <p className="font-mono text-[0.68rem] font-medium uppercase text-primary">
                                    ★ {tr("Co-author of a paper", "Coautora de un artículo")}
                                </p>
                                <p lang="en" className="mt-1.5 font-serif text-xl italic leading-snug text-foreground">{copy.publication.title}</p>
                                <p className="mt-2 text-xs leading-relaxed text-foreground/75">{copy.publication.authors}</p>
                                <p className="mt-1 text-xs leading-relaxed text-foreground/60">{tr("Presented at", "Presentado en")} {copy.publication.venue}</p>
                            </div>
                        )}
                        <div className="mt-6 flex flex-wrap gap-3">
                            <Link href={copy.href} target="_blank" rel="noreferrer" className={`${inkButton} px-6 py-3 text-sm`}>
                                {tr("View project", "Ver proyecto")} <span aria-hidden="true">↗</span>
                            </Link>
                            {copy.repo && (
                                <Link href={copy.repo} target="_blank" rel="noreferrer" className={`${outlineButton} px-6 py-3 text-sm`}>
                                    {tr("View code", "Ver código")} <span aria-hidden="true">↗</span>
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </motion.article>
        </li>
    );
}

export default function Projects() {
    const tr = useT();
    const ref = useRef<HTMLOListElement>(null);
    const stacked = useStacked();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

    return (
        <section id="projects" className="relative bg-background px-4 py-28 sm:px-10">
            <PlateHeading
                plate="II"
                label={tr("Projects", "Proyectos")}
                title={tr("The", "La")}
                accent={tr("collection", "colección")}
                text={tr(
                    "Each project is a bloom I grew, from the first analysis to the last interface detail.",
                    "Cada proyecto es una flor que cultivé, desde el primer análisis hasta el último detalle de interfaz."
                )}
            />

            <ol ref={ref} className="mx-auto mt-16 max-w-6xl space-y-10">
                {projects.map((project, i) => (
                    <Sheet key={project.slug} project={project} index={i} progress={scrollYProgress} stacked={stacked} />
                ))}
            </ol>

            <div className="mt-16 flex justify-center">
                <Link href="https://github.com/dannasndz" target="_blank" rel="noreferrer" className={`${outlineButton} px-7 py-3.5 text-sm`}>
                    {tr("See more on GitHub", "Ver más en GitHub")} <span aria-hidden="true">→</span>
                </Link>
            </div>
        </section>
    );
}

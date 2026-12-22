'use client'
import { useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Bloom, { type BloomVariant } from "@/components/night/Bloom";
import Fireflies from "@/components/night/Fireflies";
import Heading from "@/components/night/Heading";
import { useLang, useT } from "@/lib/i18n";
import { projects, projectsEn, type Project, type ProjectAccent } from "@/data/projects";

const variants: BloomVariant[] = ["peony", "star", "daisy", "lotus"];

const glow: Record<ProjectAccent, string> = {
    rose: "var(--color-primary)",
    lilac: "var(--color-lilac)",
    gold: "var(--color-accent)",
    sage: "var(--color-secondary)",
};

const STACK_QUERY = "(min-width: 1024px) and (min-height: 700px)";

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

/** A glass bell jar holding the project's own flower. */
function Cloche({ variant, project }: { variant: BloomVariant; project: Project }) {
    return (
        <div className="relative mx-auto flex h-[340px] w-full max-w-[300px] flex-col items-center sm:h-[400px]">
            <div className="h-5 w-5 rounded-full border border-foreground/30 bg-foreground/10" />
            <div className="relative -mt-1 w-full flex-1 overflow-hidden rounded-t-[999px] border border-b-0 border-foreground/25 bg-gradient-to-br from-foreground/[0.1] via-transparent to-foreground/[0.04]">
                <div aria-hidden="true" className="drift absolute inset-x-8 top-16 h-40 rounded-full opacity-30 blur-[60px]" style={{ background: glow[project.accent] }} />
                <Fireflies count={9} />
                <svg viewBox="0 0 100 160" aria-hidden="true" className="absolute bottom-0 left-1/2 h-[55%] -translate-x-1/2 text-secondary">
                    <path d="M50 160 C40 110 62 70 50 0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M49 120 C20 118 10 96 12 82 C36 84 48 100 49 120Z M51 92 C78 90 90 70 88 54 C64 58 52 72 51 92Z" fill="currentColor" opacity="0.75" />
                </svg>
                <div className="absolute inset-x-6 top-10 transition-transform duration-700 group-hover:rotate-12 group-hover:scale-110">
                    <Bloom variant={variant} tone={project.accent} className="w-full" />
                </div>
                <div aria-hidden="true" className="absolute left-5 top-14 h-40 w-2 rounded-full bg-white/20 blur-[2px]" />
            </div>
            <div className="h-7 w-[112%] rounded-[50%/100%_100%_0_0] border border-foreground/20 bg-surface" />
            <div className="h-4 w-[104%] rounded-b-2xl bg-foreground/10" />
        </div>
    );
}

interface CardProps {
    project: Project;
    index: number;
    progress: MotionValue<number>;
    stacked: boolean;
}

function Specimen({ project, index, progress, stacked }: CardProps) {
    const tr = useT();
    const lang = useLang();
    const copy = lang === "en" ? { ...project, ...projectsEn[project.slug] } : project;
    const total = projects.length;
    const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.045]);

    return (
        <li className="lg:[@media(min-height:700px)]:sticky" style={{ top: `${96 + index * 24}px` }}>
            <motion.article
                style={{ scale: stacked ? scale : 1, transformOrigin: "top center" }}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="group relative grid items-center gap-8 overflow-hidden rounded-[2.5rem] border border-line bg-surface p-6 shadow-[0_-20px_60px_-40px_rgba(0,0,0,0.8)] sm:p-10 lg:grid-cols-[0.8fr_1.2fr]"
            >
                <span aria-hidden="true" className="pointer-events-none absolute -right-4 -top-10 font-serif text-[11rem] italic leading-none text-foreground/[0.04]">
                    0{index + 1}
                </span>

                <div className={index % 2 ? "lg:order-2" : undefined}>
                    <Cloche variant={variants[index % variants.length]} project={project} />
                </div>

                <div className="relative">
                    <div className="flex flex-wrap items-center gap-3 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-foreground/50">
                        <span className="rounded-full border border-line px-3 py-1.5">{tr("Specimen", "Espécimen")} N.º 0{index + 1}</span>
                        <span>{copy.category} · {copy.year}</span>
                        {copy.highlight && <span className="rounded-full bg-accent px-3 py-1.5 text-background">★ {copy.highlight}</span>}
                    </div>
                    <h3 className="mt-5 font-serif text-4xl font-light text-foreground sm:text-6xl">{copy.title}</h3>
                    <p className="mt-2 font-serif text-xl italic" style={{ color: glow[project.accent] }}>{copy.tagline}</p>
                    <p className="mt-4 max-w-xl text-[0.93rem] leading-relaxed text-foreground/60">{copy.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                        {copy.stack.map((tech) => (
                            <li key={tech} className="rounded-full border border-line bg-background/50 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-foreground/65">{tech}</li>
                        ))}
                    </ul>
                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-foreground/45">{copy.role}</p>
                        <Link href={copy.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-[0.78rem] font-semibold text-background transition-colors hover:bg-primary">
                            {tr("View project", "Ver proyecto")} <span aria-hidden="true">↗</span>
                        </Link>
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
            <Heading
                eyebrow={tr("Projects", "Proyectos")}
                title={tr("The", "El")}
                accent={tr("greenhouse", "invernadero")}
                text={tr(
                    "Each project is a specimen I grew, from the first analysis to the last interface detail.",
                    "Cada proyecto es un espécimen que cultivé, desde el primer análisis hasta el último detalle de interfaz."
                )}
            />

            <ol ref={ref} className="mx-auto mt-16 max-w-6xl space-y-10">
                {projects.map((project, i) => (
                    <Specimen key={project.slug} project={project} index={i} progress={scrollYProgress} stacked={stacked} />
                ))}
            </ol>

            <div className="mt-16 flex justify-center">
                <Link href="https://github.com/dannasndz" target="_blank" rel="noreferrer" className="rounded-full border border-primary/40 px-6 py-3 text-[0.85rem] font-semibold text-primary transition-colors hover:bg-primary/10">
                    {tr("See more on GitHub", "Ver más en GitHub")} →
                </Link>
            </div>
        </section>
    );
}

'use client'
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import SplitText from "@/components/SplitText";
import MonoLabel from "@/components/MonoLabel";
import Reveal from "@/components/Reveal";
import Flower from "@/components/Flower";
import Leaf from "@/components/Leaf";
import Meadow from "@/components/Meadow";
import Pollinators from "@/components/Pollinators";
import ProjectArch from "@/components/ProjectArch";
import { cn } from "@/lib/utils";
import { useLang, useT } from "@/lib/i18n";
import { projects, projectsEn } from "@/data/projects";

const handleAnimationComplete = () => {};

export default function Projects() {
    const tr = useT();
    const lang = useLang();
    const vineRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: vineRef,
        offset: ["start 0.85", "end 0.55"],
    });
    const vineScale = useTransform(scrollYProgress, [0, 1], [0.02, 1]);
    const reduceMotion = useReducedMotion();

    return (
        <section
            id="projects"
            className="relative overflow-hidden bg-background-secondary/40 px-6 py-20 sm:px-10 sm:py-28 lg:px-8 lg:py-28"
        >
            <div
                aria-hidden="true"
                className="drift pointer-events-none absolute -right-24 top-24 h-[40vh] w-[36vw] rounded-full bg-primary/10 blur-[140px]"
            />

            <Image
                src="/Lirio.png"
                alt=""
                aria-hidden="true"
                width={1007}
                height={977}
                className="pointer-events-none absolute -right-12 top-8 z-0 w-[30vw] max-w-[300px] opacity-[0.08]"
            />

            <Meadow />
            <Pollinators />

            <div className="relative mx-auto max-w-5xl">
                <div className="mb-14 flex flex-col gap-6 border-b border-line pb-10 lg:flex-row lg:items-end lg:justify-between">
                    <Reveal>
                        <MonoLabel className="mb-5">{tr("Projects", "Proyectos")}</MonoLabel>
                        <h2 key={lang} className="text-[2.2rem] font-black leading-[1.02] tracking-tight text-foreground sm:text-[3rem] md:text-[3.6rem] lg:text-[4rem]">
                            <SplitText
                                text={tr("Systems that", "Sistemas que")}
                                className="text-foreground"
                                tag="span"
                                delay={45}
                                duration={1.15}
                                ease="power3.out"
                                splitType="chars"
                                from={{ opacity: 0, y: 40 }}
                                to={{ opacity: 1, y: 0 }}
                                threshold={0.1}
                                rootMargin="-100px"
                                textAlign="left"
                                onLetterAnimationComplete={handleAnimationComplete}
                            />
                            <br />
                            <SplitText
                                text={tr("come alive.", "cobran vida.")}
                                className="font-serif font-medium italic text-primary"
                                tag="span"
                                delay={45}
                                duration={1.15}
                                ease="power3.out"
                                splitType="chars"
                                from={{ opacity: 0, y: 40 }}
                                to={{ opacity: 1, y: 0 }}
                                threshold={0.1}
                                rootMargin="-100px"
                                textAlign="left"
                                onLetterAnimationComplete={handleAnimationComplete}
                            />
                        </h2>
                    </Reveal>

                    <Reveal delay={0.15}>
                        <p className="max-w-sm text-[0.92rem] leading-relaxed text-foreground/55 lg:text-right">
                            {tr(
                                "A vine of projects I have grown, from initial analysis to interface detail.",
                                "Una enredadera de proyectos que he cultivado, del análisis inicial al detalle de interfaz."
                            )}
                        </p>
                    </Reveal>
                </div>

                <div ref={vineRef} className="relative mt-12">
                    <motion.div
                        aria-hidden="true"
                        style={{ scaleY: reduceMotion ? 1 : vineScale }}
                        className="absolute bottom-2 left-[19px] top-2 w-[2px] origin-top rounded-full bg-secondary/35 lg:left-1/2 lg:-ml-px"
                    />

                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
                        <Leaf className="absolute left-1/2 top-[5%] h-4 w-4 -translate-x-[2.75rem] -rotate-[55deg] text-secondary/30" />
                        <Leaf className="absolute left-1/2 top-[11%] h-3 w-3 translate-x-[2rem] rotate-[55deg] text-secondary/25" />
                        <Leaf className="absolute left-1/2 top-[19%] h-4 w-4 -translate-x-[3.25rem] -rotate-[65deg] text-secondary/35" />
                        <Leaf className="absolute left-1/2 top-[26%] h-3 w-3 translate-x-[2.5rem] rotate-[60deg] text-secondary/25" />
                        <Leaf className="absolute left-1/2 top-[35%] h-3.5 w-3.5 -translate-x-[2.5rem] -rotate-[50deg] text-secondary/30" />
                        <Leaf className="absolute left-1/2 top-[43%] h-4 w-4 translate-x-[3rem] rotate-[65deg] text-secondary/35" />
                        <Leaf className="absolute left-1/2 top-[52%] h-3 w-3 -translate-x-[2.25rem] -rotate-[60deg] text-secondary/25" />
                        <Leaf className="absolute left-1/2 top-[60%] h-3.5 w-3.5 translate-x-[2.75rem] rotate-[50deg] text-secondary/30" />
                        <Leaf className="absolute left-1/2 top-[69%] h-4 w-4 -translate-x-[3rem] -rotate-[65deg] text-secondary/35" />
                        <Leaf className="absolute left-1/2 top-[78%] h-3 w-3 translate-x-[2.25rem] rotate-[60deg] text-secondary/25" />
                        <Leaf className="absolute left-1/2 top-[87%] h-3.5 w-3.5 -translate-x-[2.5rem] -rotate-[50deg] text-secondary/30" />
                        <Leaf className="absolute left-1/2 top-[94%] h-3 w-3 translate-x-[2.75rem] rotate-[60deg] text-secondary/25" />
                    </div>

                    <ol className="relative space-y-14 lg:space-y-20">
                        {projects.map((project, i) => {
                            const isLeft = i % 2 === 0;
                            const copy = lang === "en" ? { ...project, ...projectsEn[project.slug] } : project;
                            return (
                                <li
                                    key={project.slug}
                                    className="relative lg:grid lg:grid-cols-2 lg:items-center lg:gap-x-20"
                                >
                                    <div className="absolute left-5 top-10 z-10 lg:left-1/2 lg:top-1/2 lg:-mt-5">
                                        <motion.span
                                            className="-ml-5 relative flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface shadow-[0_10px_24px_-14px_rgba(42,28,34,0.5)]"
                                            initial={{ scale: 0.5, opacity: 0, rotate: -20 }}
                                            whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
                                            viewport={{ once: true, amount: 0.7 }}
                                            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                                        >
                                            <Flower className="h-5 w-5" />
                                            <Leaf className="absolute -right-6 top-1/2 h-4 w-4 rotate-45 text-secondary/45" />
                                            <Leaf className="absolute -left-7 top-[36%] hidden h-5 w-5 -rotate-45 text-secondary/50 lg:block" />
                                            <Leaf className="absolute -right-8 top-[64%] hidden h-5 w-5 rotate-[60deg] text-secondary/40 lg:block" />
                                        </motion.span>
                                    </div>

                                    <div
                                        className={cn(
                                            "pl-14 lg:pl-0",
                                            isLeft ? "lg:col-start-1 lg:pr-12" : "lg:col-start-2 lg:pl-12"
                                        )}
                                    >
                                        <Reveal delay={(i % 2) * 0.08}>
                                            <ProjectArch project={project} title={copy.title} index={i} />
                                        </Reveal>
                                    </div>

                                    <div
                                        className={cn(
                                            "mt-8 pl-14 lg:mt-0 lg:row-start-1 lg:pl-0",
                                            isLeft ? "lg:col-start-2 lg:pl-12" : "lg:col-start-1 lg:pr-12"
                                        )}
                                    >
                                        <Reveal delay={0.12}>
                                            <div className="max-w-md">
                                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                                                    <span className="inline-flex items-center gap-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-foreground/45">
                                                        <Flower className="h-3 w-3 text-primary/60" />
                                                        {copy.category}
                                                    </span>
                                                    <span className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-foreground/30">
                                                        {copy.year}
                                                    </span>
                                                    {copy.highlight && (
                                                        <span className="inline-flex items-center gap-1 rounded-md border border-accent/50 bg-accent/10 px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-[0.12em] text-foreground">
                                                            <Flower className="h-3 w-3" />
                                                            {copy.highlight}
                                                        </span>
                                                    )}
                                                </div>

                                                <h3 className="mt-3 font-serif text-3xl font-medium italic text-foreground sm:text-4xl">
                                                    {copy.title}
                                                </h3>
                                                <p className="mt-3 text-[0.92rem] leading-relaxed text-foreground/60">
                                                    {copy.description}
                                                </p>

                                                <div className="mt-4 flex flex-wrap gap-1.5">
                                                    {copy.stack.map((tech) => (
                                                        <span
                                                            key={tech}
                                                            className="rounded-full border border-secondary/25 bg-surface/45 px-2.5 py-0.5 text-[0.58rem] font-semibold uppercase tracking-[0.08em] text-foreground/60"
                                                        >
                                                            {tech}
                                                        </span>
                                                    ))}
                                                </div>

                                                <p className="mt-4 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-foreground/45">
                                                    {copy.role}
                                                </p>

                                                <Link
                                                    href={copy.href}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="mt-5 inline-flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-primary transition-colors duration-200 hover:text-secondary"
                                                >
                                                    {tr("View project", "Ver proyecto")}
                                                    <span aria-hidden="true">↗</span>
                                                </Link>
                                            </div>
                                        </Reveal>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                </div>

                <Reveal className="relative mt-16 flex justify-center" delay={0.1}>
                    <Link
                        href="https://github.com/dannasndz"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/60 px-6 py-3 text-[0.85rem] font-semibold text-primary transition-colors duration-200 hover:border-primary/60 hover:bg-primary/5"
                    >
                        {tr("See more on GitHub", "Ver más en GitHub")}
                        <span aria-hidden="true">→</span>
                    </Link>
                </Reveal>
            </div>
        </section>
    );
}

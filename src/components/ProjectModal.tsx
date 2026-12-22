"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import Flower from "./Flower";
import { cn } from "@/lib/utils";
import type { Project, ProjectAccent } from "@/data/projects";

const gradients: Record<ProjectAccent, string> = {
    rose: "from-primary/25 via-lilac/15 to-transparent",
    lilac: "from-lilac/25 via-primary/15 to-transparent",
    gold: "from-accent/25 via-primary/15 to-transparent",
    sage: "from-secondary/25 via-lilac/15 to-transparent",
};

interface ProjectModalProps {
    project: Project | null;
    onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
    const closeRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!project) return;
        closeRef.current?.focus();
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", onKey);
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = previous;
        };
    }, [project, onClose]);

    return (
        <AnimatePresence>
            {project && (
                <motion.div
                    key={project.slug}
                    className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                >
                    <div
                        aria-hidden="true"
                        onClick={onClose}
                        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
                    />

                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby={`project-${project.slug}-title`}
                        initial={{ opacity: 0, y: 26, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 16, scale: 0.98 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="relative w-full max-w-lg overflow-hidden rounded-[2rem] border border-line/80 bg-surface shadow-[0_50px_120px_-40px_rgba(42,28,34,0.5)]"
                    >
                        <button
                            ref={closeRef}
                            type="button"
                            onClick={onClose}
                            aria-label="Cerrar"
                            className="absolute right-4 top-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-background/80 text-foreground/60 backdrop-blur transition-colors duration-200 hover:border-primary/50 hover:text-primary"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                                <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
                            </svg>
                        </button>

                        <div className="max-h-[88vh] overflow-y-auto">
                            <div
                                className={cn(
                                    "relative overflow-hidden border-b border-line/60 bg-gradient-to-br px-7 pb-6 pt-8",
                                    gradients[project.accent]
                                )}
                            >
                                <Flower className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 text-background/60" />
                                <div className="relative">
                                    <div className="flex items-center gap-3 pr-10">
                                        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-foreground/50">
                                            {project.category}
                                        </span>
                                        <span className="rounded-full border border-line/70 bg-background/60 px-2.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-foreground/55">
                                            {project.year}
                                        </span>
                                    </div>

                                    <h3
                                        id={`project-${project.slug}-title`}
                                        className="mt-3 font-serif text-3xl font-medium italic text-foreground"
                                    >
                                        {project.title}
                                    </h3>
                                    <p className="mt-1 text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-primary/80">
                                        {project.tagline}
                                    </p>

                                    {project.highlight && (
                                        <span className="mt-4 inline-flex rounded-full bg-gradient-to-r from-primary to-neon px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-background">
                                            {project.highlight}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="px-7 py-6">
                                <p className="text-[0.92rem] leading-relaxed text-foreground/65">
                                    {project.description}
                                </p>

                                <div className="mt-6">
                                    <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-foreground/40">
                                        Stack
                                    </p>
                                    <div className="mt-2 flex flex-wrap gap-1.5">
                                        {project.stack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="rounded-full border border-line bg-background/60 px-2.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.08em] text-foreground/55"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-line/60 pt-5 sm:grid-cols-2">
                                    <div>
                                        <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-foreground/40">
                                            Participación
                                        </dt>
                                        <dd className="mt-1 text-[0.85rem] text-foreground/70">
                                            {project.role}
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-foreground/40">
                                            Año
                                        </dt>
                                        <dd className="mt-1 text-[0.85rem] text-foreground/70">
                                            {project.year}
                                        </dd>
                                    </div>
                                    {project.highlight && (
                                        <div>
                                            <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-foreground/40">
                                                Reconocimiento
                                            </dt>
                                            <dd className="mt-1 text-[0.85rem] font-semibold text-primary">
                                                {project.highlight}
                                            </dd>
                                        </div>
                                    )}
                                </dl>

                                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                                    <Link
                                        href={project.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-neon px-6 py-3 text-[0.85rem] font-semibold text-background shadow-[0_16px_34px_-18px_var(--color-primary)] transition-transform duration-200 hover:-translate-y-0.5"
                                    >
                                        Ver proyecto
                                        <span aria-hidden="true">↗</span>
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        className="inline-flex cursor-pointer items-center justify-center rounded-full border border-line px-6 py-3 text-[0.85rem] font-semibold text-foreground/60 transition-colors duration-200 hover:border-primary/40 hover:text-primary"
                                    >
                                        Cerrar
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

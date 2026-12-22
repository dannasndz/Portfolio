import { cn } from "@/lib/utils";
import Flower from "./Flower";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
    project: Project;
    onOpen: (project: Project) => void;
    className?: string;
}

const leafFill = "color-mix(in srgb, var(--color-secondary) 22%, var(--color-surface))";

export default function ProjectCard({ project, onOpen, className }: ProjectCardProps) {
    return (
        <div className={cn("relative mx-auto w-full max-w-[21rem]", className)}>
            <button
                type="button"
                onClick={() => onOpen(project)}
                aria-label={`Ver detalle de ${project.title}`}
                className="group relative block w-full cursor-pointer text-center transition-transform duration-300 hover:-translate-y-1.5"
            >
                <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full drop-shadow-[0_18px_30px_rgba(40,60,42,0.18)] transition-[filter] duration-300 group-hover:drop-shadow-[0_28px_40px_rgba(40,60,42,0.26)]"
                >
                    <path
                        d="M50 1C80 5 97 24 98 48C99 74 78 95 50 99C22 95 1 74 2 48C3 24 20 5 50 1Z"
                        fill={leafFill}
                        style={{ stroke: "var(--color-secondary)" }}
                        strokeOpacity={0.45}
                        strokeWidth={1}
                        vectorEffect="non-scaling-stroke"
                    />
                    <path
                        d="M50 3C50 34 50 66 50 97"
                        fill="none"
                        style={{ stroke: "var(--color-secondary)" }}
                        strokeOpacity={0.35}
                        strokeWidth={1}
                        vectorEffect="non-scaling-stroke"
                    />
                    <g
                        fill="none"
                        style={{ stroke: "var(--color-secondary)" }}
                        strokeOpacity={0.28}
                        strokeWidth={0.8}
                        vectorEffect="non-scaling-stroke"
                    >
                        <path d="M50 22C40 26 33 32 28 40" />
                        <path d="M50 22C60 26 67 32 72 40" />
                        <path d="M50 42C39 46 31 54 26 62" />
                        <path d="M50 42C61 46 69 54 74 62" />
                        <path d="M50 62C41 66 34 72 30 80" />
                        <path d="M50 62C59 66 66 72 70 80" />
                    </g>
                </svg>

                <Flower className="pointer-events-none absolute right-[17%] top-[16%] h-5 w-5 rotate-12 text-primary/30" />

                <div className="relative px-8 pb-11 pt-12">
                    <div className="flex flex-col items-center">
                        <span className="flex h-8 w-8 -rotate-6 items-center justify-center rounded-full border border-secondary/40 bg-surface/70 text-[0.5rem] font-bold uppercase tracking-[0.02em] text-secondary">
                            {project.year}
                        </span>

                        {project.highlight && (
                                <span className="mt-2.5 inline-flex -rotate-2 items-center gap-1.5 rounded-md border border-accent/50 bg-accent/10 px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-[0.12em] text-foreground">
                                <Flower className="h-3 w-3" />
                                {project.highlight}
                            </span>
                        )}

                        <span className="mt-3 text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-foreground/50">
                            {project.category}
                        </span>

                        <h3 className="mt-2 font-serif text-2xl font-medium italic text-foreground transition-colors duration-300 group-hover:text-secondary sm:text-[1.7rem]">
                            {project.title}
                        </h3>
                        <p className="mt-1 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-secondary">
                            {project.tagline}
                        </p>
                        <p className="mt-2 line-clamp-2 max-w-[17rem] text-[0.78rem] leading-relaxed text-foreground/60">
                            {project.description}
                        </p>

                        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                            {project.stack.map((tech) => (
                                <span
                                    key={tech}
                                    className="rounded-full border border-secondary/25 bg-surface/45 px-2.5 py-0.5 text-[0.58rem] font-semibold uppercase tracking-[0.08em] text-foreground/60"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>

                        <div className="mt-5 flex flex-col items-center gap-2.5">
                            <span aria-hidden="true" className="h-px w-16 bg-secondary/25" />
                            <span className="inline-flex items-center gap-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-foreground/50 transition-colors duration-300 group-hover:text-secondary">
                                Ver detalle
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
                                    <path fillRule="evenodd" d="M3 10a.75.75 0 0 1 .75-.75h9.69L9.22 5.03a.75.75 0 1 1 1.06-1.06l5.5 5.5a.75.75 0 0 1 0 1.06l-5.5 5.5a.75.75 0 1 1-1.06-1.06l4.22-4.22H3.75A.75.75 0 0 1 3 10Z" clipRule="evenodd" />
                                </svg>
                            </span>
                        </div>
                    </div>
                </div>
            </button>
        </div>
    );
}

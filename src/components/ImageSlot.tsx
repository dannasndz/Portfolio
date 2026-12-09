import Image from "next/image";
import { cn } from "@/lib/utils";
import Flower from "./Flower";
import LeafFrame from "./LeafFrame";
import type { Project } from "@/data/projects";

interface ImageSlotProps {
    project: Project;
    className?: string;
}

export default function ImageSlot({ project, className }: ImageSlotProps) {
    return (
        <div className={cn("relative", className)}>
            {project.image ? (
                <figure className="relative overflow-hidden rounded-[1.75rem] border border-secondary/30 bg-surface shadow-[0_24px_60px_-48px_rgba(40,60,42,0.5)]">
                    <div className="relative aspect-[4/3]">
                        <Image
                            src={project.image}
                            alt={`Imagen de ${project.title}`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            className="object-cover"
                        />
                    </div>
                    <figcaption className="border-t border-line/60 px-4 py-2.5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-foreground/45">
                        {project.title}
                    </figcaption>
                </figure>
            ) : (
                <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[1.75rem] border border-secondary/30 bg-surface/40">
                    <div className="flex flex-col items-center gap-2.5 text-center">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-secondary/30 bg-background/60">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-secondary/70">
                                <rect x="3" y="4" width="18" height="16" rx="3" />
                                <circle cx="8.5" cy="9.5" r="1.6" />
                                <path d="m4 17 4.5-4.5a2 2 0 0 1 2.8 0L20 20" />
                            </svg>
                        </span>
                        <span className="px-6 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-foreground/40">
                            Espacio para imagen
                        </span>
                    </div>
                    <Flower className="pointer-events-none absolute -bottom-3 -right-3 h-14 w-14 text-secondary/10" />
                </div>
            )}

            <LeafFrame />
        </div>
    );
}

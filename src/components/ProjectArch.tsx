'use client'
import Image from "next/image";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import Flower from "./Flower";
import Butterfly from "./Butterfly";
import type { Project } from "@/data/projects";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const spots = [
    { left: "50%", top: "0%", size: "h-5 w-5", tone: "text-primary/70", rot: "-rotate-6" },
    { left: "13%", top: "11%", size: "h-4 w-4", tone: "text-lilac/70", rot: "rotate-12" },
    { left: "87%", top: "11%", size: "h-4 w-4", tone: "text-accent/80", rot: "-rotate-12" },
    { left: "0%", top: "40%", size: "h-5 w-5", tone: "text-secondary/70", rot: "rotate-6" },
    { left: "100%", top: "40%", size: "h-5 w-5", tone: "text-primary/60", rot: "-rotate-6" },
    { left: "0%", top: "66%", size: "h-4 w-4", tone: "text-accent/70", rot: "-rotate-12" },
    { left: "100%", top: "66%", size: "h-4 w-4", tone: "text-lilac/70", rot: "rotate-12" },
    { left: "20%", top: "100%", size: "h-4 w-4", tone: "text-primary/60", rot: "rotate-6" },
    { left: "80%", top: "100%", size: "h-4 w-4", tone: "text-secondary/70", rot: "-rotate-6" },
];

interface ProjectArchProps {
    project: Project;
    index: number;
    title?: string;
}

export default function ProjectArch({ project, index, title }: ProjectArchProps) {
    const botanicalRotate = index % 2 === 0 ? "-rotate-3" : "rotate-3";

    return (
        <div className="relative mx-auto w-full max-w-[18rem]">
            <div
                className="relative overflow-hidden rounded-t-full rounded-b-[1.5rem] border border-secondary/30 shadow-[0_22px_55px_-32px_rgba(40,60,42,0.45)]"
                style={{ backgroundColor: "color-mix(in srgb, var(--color-secondary) 9%, var(--color-surface))" }}
            >
                <div className="relative aspect-[3/4]">
                    {project.image ? (
                        <Image
                            src={project.image}
                            alt={title ?? project.title}
                            fill
                            sizes="(max-width: 1024px) 80vw, 33vw"
                            className="object-cover"
                        />
                    ) : (
                        <div className="flex h-full items-center justify-center p-7">
                            <Image
                                src="/Lirio.png"
                                alt=""
                                aria-hidden="true"
                                width={1007}
                                height={977}
                                className={cn("h-[78%] w-auto object-contain opacity-80", botanicalRotate)}
                            />
                        </div>
                    )}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-t-full rounded-b-[1.5rem] ring-1 ring-inset ring-secondary/10"
                    />
                </div>
            </div>

            <span className="flutter-soft pointer-events-none absolute -right-1 top-[32%] h-6 w-6 text-primary/70">
                <Butterfly />
            </span>

            {spots.map((spot, i) => (
                <motion.span
                    key={i}
                    style={{ left: spot.left, top: spot.top }}
                    className={cn(
                        "absolute -translate-x-1/2 -translate-y-1/2",
                        spot.size,
                        spot.rot
                    )}
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: 0.15 + i * 0.1, duration: 0.5, ease: EASE }}
                >
                    <Flower className={cn("h-full w-full", spot.tone)} />
                </motion.span>
            ))}
        </div>
    );
}

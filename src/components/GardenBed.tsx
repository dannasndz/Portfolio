'use client'
import Image from "next/image";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import Flower from "./Flower";
import Leaf from "./Leaf";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const stats = [
    { value: "+1", label: "Año cultivando" },
    { value: "4", label: "Obras en flor" },
    { value: "2", label: "Primeros lugares" },
];

const roses = [
    { className: "left-[16%] bottom-[36%] h-6 w-6", delay: 0 },
    { className: "left-[36%] bottom-[58%] h-5 w-5", delay: 0.1 },
    { className: "right-[30%] bottom-[38%] h-7 w-7", delay: 0.05 },
    { className: "right-[14%] bottom-[60%] h-5 w-5", delay: 0.15 },
];

function Sprout({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={className}
        >
            <path d="M12 22V11" />
            <path d="M12 13c0-3-2-5-5-5 0 3 2 5 5 5Z" />
            <path d="M12 15c0-3 2-5 5-5 0 3-2 5-5 5Z" />
        </svg>
    );
}

interface GardenBedProps {
    watered: boolean;
}

export default function GardenBed({ watered }: GardenBedProps) {
    return (
        <div className="grid overflow-hidden rounded-[2rem] border border-line/80 lg:grid-cols-[0.85fr_1.15fr]">
            <div
                className="relative min-h-[13rem] overflow-hidden sm:min-h-[15rem]"
                style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 16%, var(--color-surface))" }}
            >
                <Leaf className="absolute bottom-0 left-2 h-28 w-28 -rotate-[75deg] text-secondary/45" />
                <Leaf className="absolute bottom-0 left-16 h-24 w-24 -rotate-[110deg] text-secondary/35" />
                <Leaf className="absolute bottom-0 right-4 h-28 w-28 rotate-[80deg] text-secondary/40" />
                <Leaf className="absolute bottom-0 right-16 h-24 w-24 rotate-[110deg] text-secondary/30" />

                <Image
                    src="/Lirio.png"
                    alt=""
                    aria-hidden="true"
                    width={1007}
                    height={977}
                    className="absolute -bottom-2 left-1/2 h-[85%] w-auto -translate-x-1/2 opacity-60"
                />

                {roses.map((rose, i) => (
                    <motion.span
                        key={i}
                        className={cn("absolute", rose.className)}
                        animate={
                            watered
                                ? { scale: 1, opacity: 1, rotate: 0 }
                                : { scale: 0.4, opacity: 0.3, rotate: -20 }
                        }
                        transition={{ delay: rose.delay, duration: 0.5, ease: EASE }}
                    >
                        <Flower className="h-full w-full text-primary/80" />
                    </motion.span>
                ))}
            </div>

            <div className="grid gap-4 bg-secondary/25 p-5 sm:grid-cols-3 sm:p-6">
                {stats.map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        className="flex flex-col items-center justify-center rounded-2xl bg-surface/95 px-4 py-6 text-center shadow-[0_18px_40px_-30px_rgba(40,60,42,0.45)]"
                        animate={
                            watered
                                ? { y: 0, opacity: 1, scale: 1 }
                                : { y: 6, opacity: 0.92, scale: 0.98 }
                        }
                        transition={{ delay: i * 0.12, duration: 0.45, ease: EASE }}
                    >
                        <motion.span
                            className="text-secondary"
                            animate={
                                watered
                                    ? { scale: 1, rotate: 0, opacity: 1 }
                                    : { scale: 0.35, rotate: -25, opacity: 0.35 }
                            }
                            transition={{
                                delay: i * 0.12 + 0.08,
                                type: "spring",
                                stiffness: 220,
                                damping: 16,
                            }}
                        >
                            <Sprout className="h-7 w-7" />
                        </motion.span>
                        <p className="mt-2 font-serif text-2xl italic text-primary">{stat.value}</p>
                        <p className="mt-1 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-foreground/45">
                            {stat.label}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

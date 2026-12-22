"use client";

import { motion } from "motion/react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface PlateHeadingProps {
    plate: string;
    label: string;
    title: string;
    accent: string;
    text?: string;
}

/** Section title, numbered like a plate of the herbarium. */
export default function PlateHeading({ plate, label, title, accent, text }: PlateHeadingProps) {
    const rise = (delay: number) => ({
        variants: { hidden: { opacity: 0, y: 36 }, shown: { opacity: 1, y: 0 } },
        transition: { duration: 0.85, delay, ease: EASE },
    });

    return (
        <motion.header className="mx-auto max-w-3xl text-center" initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.4 }}>
            <motion.p {...rise(0)} className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary">
                Lám. {plate} — {label}
            </motion.p>
            <motion.h2 {...rise(0.12)} className="mt-4 font-serif text-[3.2rem] leading-[0.95] tracking-[-0.02em] text-foreground sm:text-[5.5rem]">
                {title} <em className="pr-1 text-primary">{accent}</em>
            </motion.h2>
            {text && (
                <motion.p {...rise(0.24)} className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-foreground/75">
                    {text}
                </motion.p>
            )}
        </motion.header>
    );
}

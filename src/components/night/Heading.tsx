"use client";

import { motion } from "motion/react";
import Flower from "@/components/Flower";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface HeadingProps {
    eyebrow: string;
    title: string;
    accent: string;
    text?: string;
}

export default function Heading({ eyebrow, title, accent, text }: HeadingProps) {
    return (
        <motion.div
            className="mx-auto max-w-3xl text-center"
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.4 }}
            transition={{ staggerChildren: 0.12 }}
        >
            {[
                <p key="eyebrow" className="flex items-center justify-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.34em] text-secondary">
                    <span className="h-px w-10 bg-secondary/40" />
                    <Flower className="h-3 w-3 text-primary" />
                    {eyebrow}
                    <span className="h-px w-10 bg-secondary/40" />
                </p>,
                <h2 key="title" className="mt-5 font-serif text-[2.6rem] font-light leading-[1.02] tracking-tight text-foreground sm:text-[4rem]">
                    {title} <em className="text-glam pr-1">{accent}</em>
                </h2>,
                text ? (
                    <p key="text" className="mx-auto mt-5 max-w-lg text-[0.95rem] leading-relaxed text-foreground/60">
                        {text}
                    </p>
                ) : null,
            ].map((child, i) => (
                <motion.div
                    key={i}
                    variants={{ hidden: { opacity: 0, y: 30 }, shown: { opacity: 1, y: 0 } }}
                    transition={{ duration: 0.8, ease: EASE }}
                >
                    {child}
                </motion.div>
            ))}
        </motion.div>
    );
}

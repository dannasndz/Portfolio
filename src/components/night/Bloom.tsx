"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { cn } from "@/lib/utils";

export type BloomVariant = "peony" | "star" | "daisy" | "lotus";
export type BloomTone = "rose" | "lilac" | "gold" | "sage";

const toneVar: Record<BloomTone, string> = {
    rose: "var(--color-primary)",
    lilac: "var(--color-lilac)",
    gold: "var(--color-accent)",
    sage: "var(--color-secondary)",
};

// Every petal is drawn pointing up from the centre (100,100) of a 200x200 box.
const shapes: Record<BloomVariant, string> = {
    peony: "M100 100 C62 84 52 36 80 14 C90 6 97 14 100 20 C103 14 110 6 120 14 C148 36 138 84 100 100Z",
    star: "M100 100 C86 74 88 42 100 8 C112 42 114 74 100 100Z",
    daisy: "M100 100 C90 72 86 30 100 14 C114 30 110 72 100 100Z",
    lotus: "M100 100 C68 76 72 40 100 10 C128 40 132 76 100 100Z",
};

const rings: Record<BloomVariant, { count: number; scale: number; offset: number }[]> = {
    peony: [
        { count: 8, scale: 1, offset: 0 },
        { count: 8, scale: 0.74, offset: 22.5 },
        { count: 6, scale: 0.5, offset: 8 },
        { count: 5, scale: 0.3, offset: 40 },
    ],
    star: [
        { count: 6, scale: 1, offset: 0 },
        { count: 6, scale: 0.66, offset: 30 },
        { count: 6, scale: 0.36, offset: 0 },
    ],
    daisy: [
        { count: 14, scale: 0.98, offset: 0 },
        { count: 14, scale: 0.68, offset: 12.8 },
    ],
    lotus: [
        { count: 9, scale: 1, offset: 0 },
        { count: 7, scale: 0.72, offset: 18 },
        { count: 5, scale: 0.46, offset: 0 },
    ],
};

interface BloomProps {
    variant?: BloomVariant;
    tone?: BloomTone;
    className?: string;
    delay?: number;
    spin?: boolean;
}

export default function Bloom({ variant = "peony", tone = "rose", className, delay = 0, spin = true }: BloomProps) {
    const ref = useRef<SVGSVGElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.3 });
    const id = `bloom-${variant}-${tone}`;
    const color = toneVar[tone];

    return (
        <svg ref={ref} viewBox="0 0 200 200" aria-hidden="true" className={cn("overflow-visible", inView && "is-open", className)}>
            <defs>
                <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="100" y1="100" x2="100" y2="8">
                    <stop offset="0%" style={{ stopColor: "var(--color-accent)" }} />
                    <stop offset="45%" style={{ stopColor: color }} />
                    <stop offset="100%" style={{ stopColor: `color-mix(in srgb, ${color} 55%, white)` }} />
                </linearGradient>
                <radialGradient id={`${id}-heart`}>
                    <stop offset="0%" stopColor="#fff6dc" />
                    <stop offset="100%" style={{ stopColor: "var(--color-accent)" }} />
                </radialGradient>
            </defs>

            <g className={spin ? "bloom-spin" : undefined}>
                {rings[variant].map((ring, r) => (
                    <g key={r} className="bloom-breathe" style={{ animationDelay: `${r * -1.3}s` }}>
                        {Array.from({ length: ring.count }, (_, i) => (
                            <g key={i} transform={`rotate(${(360 / ring.count) * i + ring.offset} 100 100)`}>
                                <path
                                    className="bloom-petal"
                                    d={shapes[variant]}
                                    fill={`url(#${id})`}
                                    fillOpacity={0.62 + r * 0.1}
                                    stroke="white"
                                    strokeOpacity="0.28"
                                    strokeWidth="0.7"
                                    style={
                                        {
                                            "--petal-scale": ring.scale,
                                            animationDelay: `${delay + r * 0.22 + i * 0.045}s`,
                                        } as React.CSSProperties
                                    }
                                />
                            </g>
                        ))}
                    </g>
                ))}
            </g>

            <circle cx="100" cy="100" r="11" fill={`url(#${id}-heart)`} />
            {Array.from({ length: 10 }, (_, i) => (
                <circle key={i} cx="100" cy="84" r="1.8" fill="var(--color-accent)" transform={`rotate(${i * 36} 100 100)`} />
            ))}
        </svg>
    );
}

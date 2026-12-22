import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export const herbarium = {
    ink: "#23201C",
    cream: "#FBF7EE",
    rose: "#B0245A",
    deep: "#8E1B47",
    pink: "#D9A0AB",
    blush: "#EBC3C6",
    sage: "#7E9470",
    ochre: "#C2973F",
} as const;

interface RingProps {
    size: number;
    petals: number;
    width: number;
    fill: string;
    offset?: number;
}

/** One ring of cut-out petals with botanical linework, centred on the origin. */
function Ring({ size, petals, width, fill, offset = 0 }: RingProps) {
    const r = size / 2 - 2;
    const petal = `M0 0 C${-width} ${-r * 0.4} ${-width} ${-r * 0.88} 0 ${-r} C${width} ${-r * 0.88} ${width} ${-r * 0.4} 0 0Z`;

    return (
        <>
            {Array.from({ length: petals }, (_, i) => (
                <g key={i} transform={`rotate(${offset + (360 / petals) * i})`}>
                    <path d={petal} fill={fill} stroke={herbarium.ink} strokeOpacity="0.65" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
                    <path d={`M0 ${-r * 0.3} L0 ${-r * 0.78}`} stroke={herbarium.ink} strokeOpacity="0.3" vectorEffect="non-scaling-stroke" />
                </g>
            ))}
        </>
    );
}

export interface BlossomProps {
    /** Design size in px; the flower scales to the width of its container. */
    size: number;
    petals: number;
    outer: string;
    inner: string;
    heart: string;
    delay?: number;
    reverse?: boolean;
    className?: string;
}

/** Pops open, then its two rings turn in opposite directions forever. */
export default function Blossom({ size, petals, outer, inner, heart, delay = 0, reverse, className }: BlossomProps) {
    // Two petal steps every 8 seconds, so one full turn takes 4s per petal.
    const spin = (backwards: boolean): CSSProperties => ({
        animationDuration: `${petals * 4}s`,
        animationDirection: backwards ? "reverse" : "normal",
    });

    return (
        <div aria-hidden="true" className={cn("pointer-events-none absolute aspect-square -translate-x-1/2 -translate-y-1/2", className)}>
            <svg viewBox={`${-size / 2} ${-size / 2} ${size} ${size}`} className="h-full w-full overflow-visible">
                <g className="herb-pop" style={{ animationDelay: `${delay}s` }}>
                    <g className="herb-spin" style={spin(Boolean(reverse))}>
                        <Ring size={size} petals={petals} width={(size * 0.62) / petals + size * 0.05} fill={outer} />
                    </g>
                </g>
                <g className="herb-pop" style={{ animationDelay: `${delay + 0.18}s` }}>
                    <g className="herb-spin" style={spin(!reverse)}>
                        <Ring size={Math.round(size * 0.66)} petals={petals} width={(size * 0.4) / petals + size * 0.035} fill={inner} offset={180 / petals} />
                    </g>
                </g>
                <g className="herb-pop" style={{ animationDelay: `${delay + 0.4}s` }}>
                    <circle r={size * 0.1} fill={heart} stroke={herbarium.ink} strokeOpacity="0.7" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
                </g>
            </svg>
        </div>
    );
}

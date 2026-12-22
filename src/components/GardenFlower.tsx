import { cn } from "@/lib/utils";
import type { FlowerSpecies } from "@/data/garden";

interface GardenFlowerProps {
    species: FlowerSpecies;
    color: string;
    width?: number;
    className?: string;
}

function Bloom({ species }: { species: FlowerSpecies }) {
    if (species === "daisy") {
        return (
            <>
                {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                    <ellipse
                        key={angle}
                        cx="24"
                        cy="13"
                        rx="3.3"
                        ry="7.4"
                        fill="currentColor"
                        transform={`rotate(${angle} 24 22)`}
                    />
                ))}
                <circle cx="24" cy="22" r="3.1" fill="var(--color-accent)" />
            </>
        );
    }

    if (species === "tulip") {
        return (
            <>
                <path
                    d="M15 27C14 15 18 7 24 7c6 0 10 8 9 20-2-4-5-6-9-6s-7 2-9 6Z"
                    fill="currentColor"
                />
                <path
                    d="M24 10c3 3 4 8 3 13"
                    stroke="var(--color-background)"
                    strokeOpacity="0.25"
                    strokeWidth="1.2"
                    fill="none"
                />
            </>
        );
    }

    if (species === "lily") {
        return (
            <>
                {[0, 60, 120, 180, 240, 300].map((angle) => (
                    <path
                        key={angle}
                        d="M24 22C21 15 22 9 24 5c2 4 3 10 0 17Z"
                        fill="currentColor"
                        transform={`rotate(${angle} 24 22)`}
                    />
                ))}
                <circle cx="24" cy="22" r="2.6" fill="var(--color-accent)" />
            </>
        );
    }

    return (
        <>
            <circle cx="24" cy="20" r="9.5" fill="currentColor" />
            <circle cx="24" cy="20" r="6.4" fill="var(--color-background)" opacity="0.18" />
            <circle cx="24" cy="20" r="3.6" fill="currentColor" />
            <circle cx="24" cy="20" r="1.5" fill="var(--color-accent)" />
        </>
    );
}

export default function GardenFlower({ species, color, width = 40, className }: GardenFlowerProps) {
    return (
        <svg
            viewBox="0 0 48 80"
            width={width}
            height={Math.round((width * 80) / 48)}
            aria-hidden="true"
            className={cn("block", className)}
        >
            <path
                d="M24 80C22 64 26 52 24 34"
                fill="none"
                stroke="var(--color-secondary)"
                strokeWidth="2.2"
                strokeLinecap="round"
            />
            <path
                d="M24 60c-8 0-12-5-12-12 8 0 12 5 12 12Z"
                fill="var(--color-secondary)"
                opacity="0.8"
            />
            <path
                d="M24 51c8 0 12-5 12-12-8 0-12 5-12 12Z"
                fill="var(--color-secondary)"
                opacity="0.62"
            />
            <g style={{ color }}>
                <Bloom species={species} />
            </g>
        </svg>
    );
}

import { cn } from "@/lib/utils";

interface FlowerProps {
    className?: string;
}

export default function Flower({ className }: FlowerProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className={cn("text-primary", className)}
        >
            <g fill="currentColor">
                <ellipse cx="12" cy="5.4" rx="3" ry="4.4" />
                <ellipse cx="12" cy="5.4" rx="3" ry="4.4" transform="rotate(72 12 12)" />
                <ellipse cx="12" cy="5.4" rx="3" ry="4.4" transform="rotate(144 12 12)" />
                <ellipse cx="12" cy="5.4" rx="3" ry="4.4" transform="rotate(216 12 12)" />
                <ellipse cx="12" cy="5.4" rx="3" ry="4.4" transform="rotate(288 12 12)" />
            </g>
            <circle cx="12" cy="12" r="2.3" fill="var(--color-accent)" />
        </svg>
    );
}

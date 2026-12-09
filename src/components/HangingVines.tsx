import { cn } from "@/lib/utils";

interface HangingVinesProps {
    className?: string;
}

export default function HangingVines({ className }: HangingVinesProps) {
    return (
        <svg
            viewBox="0 0 160 230"
            fill="none"
            aria-hidden="true"
            className={cn("text-secondary/45", className)}
        >
            <path
                d="M18 0C30 40 8 78 26 118c14 32 6 66 28 102"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
            />
            <path
                d="M92 0c-6 34 18 54 6 92-10 32 6 60 22 90"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                opacity="0.7"
            />
            <g fill="currentColor" opacity="0.5">
                <path d="M28 42c-9-1-14-8-12-17 9 1 14 8 12 17Z" />
                <path d="M22 86c9-1 14-8 12-17-9 1-14 8-12 17Z" />
                <path d="M34 128c-9-1-14-8-12-17 9 1 14 8 12 17Z" />
                <path d="M96 50c9-1 14-8 12-17-9 1-14 8-12 17Z" />
                <path d="M104 96c-9-1-14-8-12-17 9 1 14 8 12 17Z" />
                <path d="M62 168c9-1 14-8 12-17-9 1-14 8-12 17Z" />
            </g>
            <g fill="var(--color-primary)" opacity="0.7">
                <circle cx="34" cy="150" r="5" />
                <circle cx="120" cy="120" r="4.5" />
                <circle cx="70" cy="206" r="4" />
            </g>
        </svg>
    );
}

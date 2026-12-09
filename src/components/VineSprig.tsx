import { cn } from "@/lib/utils";

interface VineSprigProps {
    className?: string;
}

export default function VineSprig({ className }: VineSprigProps) {
    return (
        <svg
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
            className={cn("text-secondary/45", className)}
        >
            <path
                d="M6 58C18 46 12 34 26 26c12-7 22-4 32-16"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
            />
            <g fill="currentColor" opacity="0.5">
                <path d="M20 40c-6 1-10-2-11-8 6-1 10 2 11 8Z" />
                <path d="M34 29c-1-6 2-9 7-10 1 6-2 9-7 10Z" />
                <path d="M48 21c0-5 3-8 8-8 0 5-3 8-8 8Z" />
            </g>
            <circle cx="60" cy="8" r="2.6" fill="var(--color-accent)" opacity="0.7" />
        </svg>
    );
}

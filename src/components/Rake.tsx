import { cn } from "@/lib/utils";

interface RakeProps {
    className?: string;
}

export default function Rake({ className }: RakeProps) {
    return (
        <svg
            viewBox="0 0 64 96"
            fill="none"
            aria-hidden="true"
            className={cn("text-foreground/55", className)}
        >
            <path d="M32 10v48" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <path d="M28 8h8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <path d="M13 60h38" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <g stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                <path d="M18 62v16" />
                <path d="M26 62v18" />
                <path d="M34 62v18" />
                <path d="M42 62v16" />
                <path d="M50 62v14" />
            </g>
        </svg>
    );
}

import { cn } from "@/lib/utils";
import type { CSSProperties } from "react";

interface LeafProps {
    className?: string;
    style?: CSSProperties;
}

export default function Leaf({ className, style }: LeafProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className={cn("text-secondary/40", className)}
            style={style}
        >
            <path d="M12 2c5 4 7 10 0 20-7-10-5-16 0-20Z" />
            <path d="M12 6v12" stroke="var(--color-background)" strokeWidth="0.6" strokeOpacity="0.5" />
        </svg>
    );
}

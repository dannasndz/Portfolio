import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface StatusChipProps {
    children: ReactNode;
    tone?: "neon" | "lilac" | "secondary";
    className?: string;
}

const tones: Record<NonNullable<StatusChipProps["tone"]>, string> = {
    neon: "bg-neon",
    lilac: "bg-lilac",
    secondary: "bg-secondary",
};

export default function StatusChip({ children, tone = "neon", className }: StatusChipProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center gap-2 rounded-full border border-line bg-background/60 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-foreground/55",
                className
            )}
        >
            <span className={cn("h-1.5 w-1.5 rounded-full", tones[tone])} />
            {children}
        </span>
    );
}

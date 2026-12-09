import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import Flower from "./Flower";

interface MonoLabelProps {
    children: ReactNode;
    className?: string;
}

export default function MonoLabel({ children, className }: MonoLabelProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center gap-2.5 text-[0.66rem] font-semibold uppercase tracking-[0.3em] text-primary",
                className
            )}
        >
            <Flower className="h-3.5 w-3.5 shrink-0" />
            {children}
        </span>
    );
}

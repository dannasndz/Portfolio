import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface WindowFrameProps {
    title?: string;
    right?: ReactNode;
    children: ReactNode;
    className?: string;
    bodyClassName?: string;
}

export default function WindowFrame({
    title,
    right,
    children,
    className,
    bodyClassName,
}: WindowFrameProps) {
    return (
        <div
            className={cn(
                "relative overflow-hidden rounded-[1.75rem] border border-line/80 bg-gradient-to-b from-surface to-background-secondary/30 shadow-[0_30px_70px_-45px_rgba(42,28,34,0.55)] backdrop-blur-sm",
                className
            )}
        >
            {(title || right) && (
                <div className="flex items-center justify-between gap-3 border-b border-line/60 px-5 py-3.5">
                    {title && (
                        <span className="font-serif text-sm italic text-foreground/55">
                            {title}
                        </span>
                    )}
                    {right}
                </div>
            )}
            <div className={cn(bodyClassName)}>{children}</div>
        </div>
    );
}

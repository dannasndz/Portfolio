import { cn } from "@/lib/utils";

/** The round dashed stamp pinned on whatever won a first place. */
export default function Seal({ label, className }: { label: string; className?: string }) {
    return (
        <span className={cn("pointer-events-none absolute flex h-24 w-24 -rotate-12 items-center justify-center rounded-full border-2 border-dashed border-primary bg-surface/90 p-2 text-center font-mono text-[0.68rem] font-medium uppercase leading-snug text-primary", className)}>
            ★ {label}
        </span>
    );
}

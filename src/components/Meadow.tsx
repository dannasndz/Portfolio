import { cn } from "@/lib/utils";
import Flower from "./Flower";

interface MeadowProps {
    className?: string;
}

export default function Meadow({ className }: MeadowProps) {
    return (
        <div
            aria-hidden="true"
            className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
        >
            <div className="absolute -right-12 top-6 h-48 w-48 rounded-full bg-accent/15 blur-3xl" />
            <div className="absolute left-[6%] top-[12%] h-6 w-24 rounded-full bg-surface/60 blur-md" />
            <div className="absolute right-[26%] top-[22%] h-5 w-16 rounded-full bg-surface/40 blur-md" />

            <svg
                viewBox="0 0 1200 140"
                preserveAspectRatio="none"
                className="absolute inset-x-0 bottom-0 h-24 w-full sm:h-32"
            >
                <path
                    fill="var(--color-secondary)"
                    opacity="0.08"
                    d="M0 140V84c130-24 260-4 390 10s260 4 390-10 220-16 420 0v56Z"
                />
                <path
                    fill="var(--color-secondary)"
                    opacity="0.14"
                    d="M0 140V108c150-14 300 6 450 10s300-4 450-14 200-2 300 6v30Z"
                />
            </svg>

            <Flower className="absolute bottom-8 left-[10%] h-4 w-4 text-primary/40" />
            <Flower className="absolute bottom-14 left-[28%] h-3 w-3 text-accent/50" />
            <Flower className="absolute bottom-9 right-[16%] h-4 w-4 text-lilac/40" />
            <Flower className="absolute bottom-16 right-[32%] h-3 w-3 text-primary/30" />
            <Flower className="absolute bottom-12 left-[46%] h-3.5 w-3.5 text-accent/40" />
        </div>
    );
}

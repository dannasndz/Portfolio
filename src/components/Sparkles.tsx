import { cn } from "@/lib/utils";
import Flower from "./Flower";

interface SparklesProps {
    className?: string;
}

export default function Sparkles({ className }: SparklesProps) {
    return (
        <div aria-hidden="true" className={cn("pointer-events-none absolute", className)}>
            <Flower className="twinkle absolute h-4 w-4 text-primary/70" />
            <Flower className="twinkle absolute left-8 top-5 h-2.5 w-2.5 text-lilac/80" />
            <Flower className="twinkle absolute -left-3 top-12 h-2 w-2 text-accent/80" />
            <Flower className="twinkle absolute left-4 top-20 h-2.5 w-2.5 text-primary/50" />
        </div>
    );
}

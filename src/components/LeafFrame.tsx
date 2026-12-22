import { cn } from "@/lib/utils";
import Leaf from "./Leaf";

const edge = [3, 10, 17, 24, 31, 38, 45, 52, 59, 66, 73, 80, 87, 94];
const side = [14, 26, 38, 50, 62, 74, 86];

const sizes = ["h-3 w-3", "h-3.5 w-3.5", "h-4 w-4"];
const tones = ["text-secondary/50", "text-secondary/40", "text-secondary/60"];

interface LeafFrameProps {
    className?: string;
}

export default function LeafFrame({ className }: LeafFrameProps) {
    return (
        <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0", className)}>
            {edge.map((x, i) => (
                <Leaf
                    key={`t-${x}`}
                    style={{ left: `${x}%`, top: 0 }}
                    className={cn(
                        "absolute -translate-x-1/2 -translate-y-1/2",
                        sizes[i % sizes.length],
                        tones[i % tones.length],
                        i % 2 === 0 ? "-rotate-[65deg]" : "rotate-[65deg]"
                    )}
                />
            ))}
            {edge.map((x, i) => (
                <Leaf
                    key={`b-${x}`}
                    style={{ left: `${x}%`, top: "100%" }}
                    className={cn(
                        "absolute -translate-x-1/2 -translate-y-1/2",
                        sizes[(i + 1) % sizes.length],
                        tones[(i + 1) % tones.length],
                        i % 2 === 0 ? "rotate-[125deg]" : "-rotate-[125deg]"
                    )}
                />
            ))}
            {side.map((y, i) => (
                <Leaf
                    key={`l-${y}`}
                    style={{ left: 0, top: `${y}%` }}
                    className={cn(
                        "absolute -translate-x-1/2 -translate-y-1/2 -rotate-90",
                        sizes[i % sizes.length],
                        tones[i % tones.length]
                    )}
                />
            ))}
            {side.map((y, i) => (
                <Leaf
                    key={`r-${y}`}
                    style={{ left: "100%", top: `${y}%` }}
                    className={cn(
                        "absolute -translate-x-1/2 -translate-y-1/2 rotate-90",
                        sizes[(i + 1) % sizes.length],
                        tones[(i + 1) % tones.length]
                    )}
                />
            ))}
        </div>
    );
}

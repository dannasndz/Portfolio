import { cn } from "@/lib/utils";

// Deterministic positions so server and client render the same markup.
const spread = (i: number, step: number, mod: number) => (i * step) % mod;

export default function Fireflies({ count = 24, className }: { count?: number; className?: string }) {
    return (
        <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
            {Array.from({ length: count }, (_, i) => (
                <span
                    key={i}
                    className="firefly"
                    style={{
                        left: `${spread(i, 37, 97) + 1}%`,
                        top: `${spread(i, 53, 89) + 5}%`,
                        width: `${2 + (i % 3)}px`,
                        height: `${2 + (i % 3)}px`,
                        animationDuration: `${7 + (i % 6)}s, ${2 + (i % 4)}s`,
                        animationDelay: `${-spread(i, 7, 11)}s, ${-(i % 5)}s`,
                    }}
                />
            ))}
        </div>
    );
}

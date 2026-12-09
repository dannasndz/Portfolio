import { cn } from "@/lib/utils";
import Flower from "./Flower";

const petals = [
    { left: "6%", size: 16, delay: "0s", duration: "18s", color: "text-primary/40" },
    { left: "15%", size: 10, delay: "5s", duration: "22s", color: "text-lilac/50" },
    { left: "27%", size: 14, delay: "2s", duration: "20s", color: "text-accent/40" },
    { left: "41%", size: 9, delay: "8s", duration: "24s", color: "text-primary/30" },
    { left: "56%", size: 15, delay: "1s", duration: "19s", color: "text-lilac/40" },
    { left: "68%", size: 11, delay: "6s", duration: "23s", color: "text-accent/40" },
    { left: "80%", size: 13, delay: "3s", duration: "21s", color: "text-primary/35" },
    { left: "91%", size: 9, delay: "9s", duration: "25s", color: "text-lilac/45" },
];

interface PetalsProps {
    className?: string;
}

export default function Petals({ className }: PetalsProps) {
    return (
        <div
            aria-hidden="true"
            className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
        >
            {petals.map((petal, i) => (
                <span
                    key={i}
                    className={cn("petal-fall absolute top-0", petal.color)}
                    style={{
                        left: petal.left,
                        width: petal.size,
                        height: petal.size,
                        animationDelay: petal.delay,
                        animationDuration: petal.duration,
                    }}
                >
                    <Flower className="h-full w-full" />
                </span>
            ))}
        </div>
    );
}

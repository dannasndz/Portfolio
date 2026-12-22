import { cn } from "@/lib/utils";
import Flower from "./Flower";
import Leaf from "./Leaf";

const edge = [4, 12, 20, 28, 36, 44, 52, 60, 68, 76, 84, 92];
const side = [14, 30, 46, 62, 78];

const sizes = ["h-3.5 w-3.5", "h-4 w-4", "h-5 w-5", "h-4 w-4"];
const flowerTones = [
    "text-primary/70",
    "text-lilac/70",
    "text-accent/80",
    "text-secondary/70",
    "text-primary/60",
];
const leafTones = ["text-secondary/50", "text-secondary/40", "text-secondary/60"];

type Edge = "top" | "bottom" | "left" | "right";

interface GarlandItemProps {
    left: string;
    top: string;
    index: number;
    edge: Edge;
}

function GarlandItem({ left, top, index, edge }: GarlandItemProps) {
    const isFlower = index % 2 === 1;
    const size = sizes[index % sizes.length];
    const tone = isFlower
        ? flowerTones[index % flowerTones.length]
        : leafTones[index % leafTones.length];
    const dir = index % 2 === 0 ? -1 : 1;
    const spread = 30 + (index % 3) * 15;

    let rotation = dir * spread;
    if (edge === "bottom") rotation += 180;
    if (edge === "left") rotation = -90 + dir * 20;
    if (edge === "right") rotation = 90 + dir * 20;

    return (
        <span
            className={cn("absolute block", size, tone)}
            style={{ left, top, transform: `translate(-50%, -50%) rotate(${rotation}deg)` }}
        >
            {isFlower ? <Flower className="h-full w-full" /> : <Leaf className="h-full w-full" />}
        </span>
    );
}

interface GardenGarlandProps {
    className?: string;
}

export default function GardenGarland({ className }: GardenGarlandProps) {
    return (
        <div
            aria-hidden="true"
            className={cn("pointer-events-none absolute inset-0 z-[200]", className)}
        >
            {edge.map((x, i) => (
                <GarlandItem key={`top-${x}`} left={`${x}%`} top="0%" index={i} edge="top" />
            ))}
            {edge.map((x, i) => (
                <GarlandItem key={`bottom-${x}`} left={`${x}%`} top="100%" index={i + 1} edge="bottom" />
            ))}
            {side.map((y, i) => (
                <GarlandItem key={`left-${y}`} left="0%" top={`${y}%`} index={i + 2} edge="left" />
            ))}
            {side.map((y, i) => (
                <GarlandItem key={`right-${y}`} left="100%" top={`${y}%`} index={i + 3} edge="right" />
            ))}
        </div>
    );
}

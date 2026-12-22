import { cn } from "@/lib/utils";
import Flower from "./Flower";

interface MarqueeProps {
    items: string[];
    className?: string;
}

export default function Marquee({ items, className }: MarqueeProps) {
    const row = [...items, ...items];

    return (
        <div className={cn("relative overflow-hidden", className)}>
            <div className="flex w-max animate-marquee items-center">
                {row.map((item, i) => (
                    <span key={`${item}-${i}`} className="flex items-center">
                        <span className="whitespace-nowrap px-5 font-serif text-lg font-medium italic text-foreground/50 sm:text-xl">
                            {item}
                        </span>
                        <Flower className="h-3 w-3 shrink-0 text-primary/40" />
                    </span>
                ))}
            </div>
        </div>
    );
}

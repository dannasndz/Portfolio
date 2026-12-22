import GardenFlower from "@/components/GardenFlower";
import { flowerColors, type FlowerColor, type FlowerSpecies } from "@/data/garden";
import { cn } from "@/lib/utils";

const species: FlowerSpecies[] = ["daisy", "tulip", "lily", "rose"];
const colors: FlowerColor[] = ["rose", "lilac", "gold", "rose", "white"];

/** A strip of swaying flowers that grows out of the bottom edge of its parent. */
export default function Meadow({ count = 26, className }: { count?: number; className?: string }) {
    return (
        <div aria-hidden="true" className={cn("pointer-events-none absolute inset-x-0 bottom-0 h-40", className)}>
            {Array.from({ length: count }, (_, i) => (
                <div
                    key={i}
                    className={cn("absolute -bottom-2 -translate-x-1/2", i % 2 === 1 && "hidden sm:block")}
                    style={{ left: `${((i + 0.5) / count) * 100}%` }}
                >
                    <div className="grow-up" style={{ animationDelay: `${((i * 7) % 13) * 0.11}s` }}>
                        <div className="plant-sway" style={{ animationDelay: `${-((i * 3) % 7) * 0.6}s` }}>
                            <GardenFlower
                                species={species[(i * 3) % species.length]}
                                color={flowerColors[colors[(i * 2) % colors.length]]}
                                width={28 + ((i * 11) % 26)}
                            />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

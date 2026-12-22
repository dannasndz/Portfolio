"use client";

import { useMemo, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import GardenFlower from "@/components/GardenFlower";
import { flowerColors, flowerSpecies, type FlowerColor } from "@/data/garden";
import { addFlower, getServerSnapshot, getSnapshot, parseFlowers, subscribe } from "@/lib/gardenStore";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Adds a random flower at a horizontal position (0-100) of the hero soil. */
export function plantFlower(x: number) {
    const colors = Object.keys(flowerColors) as FlowerColor[];
    addFlower({
        id: crypto.randomUUID(),
        x: clamp(x, 3, 97),
        y: 6 + Math.random() * 28,
        species: flowerSpecies[Math.floor(Math.random() * flowerSpecies.length)].id,
        color: colors[Math.floor(Math.random() * colors.length)],
    });
}

export function usePlanted() {
    const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
    return useMemo(() => parseFlowers(snapshot), [snapshot]);
}

export default function PlantedFlowers() {
    const flowers = usePlanted();

    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
            {flowers.map((flower) => (
                <div key={flower.id} className="absolute -bottom-2 -translate-x-1/2" style={{ left: `${flower.x}%` }}>
                    <motion.div
                        initial={{ scale: 0, rotate: -25 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 140, damping: 11 }}
                        style={{ transformOrigin: "bottom center" }}
                    >
                        <div className="plant-sway">
                            <GardenFlower species={flower.species} color={flowerColors[flower.color]} width={34 + flower.y} />
                        </div>
                    </motion.div>
                </div>
            ))}
        </div>
    );
}

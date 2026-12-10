'use client'
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Butterfly from "./Butterfly";
import Leaf from "./Leaf";
import Rake from "./Rake";
import Flower from "./Flower";
import GardenFlower from "./GardenFlower";
import {
    flowerColors,
    flowerSpecies,
    type FlowerColor,
    type GardenFlower as GardenFlowerType,
} from "@/data/garden";
import {
    addFlower,
    clearFlowers,
    getServerSnapshot,
    getSnapshot,
    parseFlowers,
    subscribe,
} from "@/lib/gardenStore";
import { useT } from "@/lib/i18n";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const clamp = (value: number, min: number, max: number) =>
    Math.min(max, Math.max(min, value));

const stones = [
    { left: "8%", bottom: "8%" },
    { left: "22%", bottom: "6%" },
    { left: "38%", bottom: "11%" },
    { left: "57%", bottom: "7%" },
    { left: "74%", bottom: "12%" },
    { left: "90%", bottom: "9%" },
];

const pollen = [
    { left: "18%", top: "34%", delay: "0s" },
    { left: "34%", top: "26%", delay: "1.1s" },
    { left: "52%", top: "38%", delay: "2.2s" },
    { left: "70%", top: "28%", delay: "0.6s" },
    { left: "84%", top: "36%", delay: "1.7s" },
];

export default function InteractiveGarden() {
    const tr = useT();
    const [lastPlanted, setLastPlanted] = useState<string | null>(null);
    const [phase, setPhase] = useState<"idle" | "sweeping">("idle");
    const reduceMotion = useReducedMotion();
    const timeouts = useRef<number[]>([]);
    const gardenRef = useRef<HTMLDivElement>(null);

    const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
    const extras = useMemo(() => parseFlowers(snapshot), [snapshot]);
    const flowers = extras;

    useEffect(() => {
        return () => {
            timeouts.current.forEach((id) => window.clearTimeout(id));
        };
    }, []);

    const plantAt = useCallback((x: number, y: number) => {
        const randomSpecies = flowerSpecies[Math.floor(Math.random() * flowerSpecies.length)].id;
        const colorKeys = Object.keys(flowerColors) as FlowerColor[];
        const randomColor = colorKeys[Math.floor(Math.random() * colorKeys.length)];
        const flower: GardenFlowerType = {
            id:
                typeof crypto !== "undefined" && "randomUUID" in crypto
                    ? crypto.randomUUID()
                    : `flower-${Date.now()}`,
            x: clamp(x, 4, 96),
            y: clamp(y, 6, 34),
            species: randomSpecies,
            color: randomColor,
        };
        addFlower(flower);
        setLastPlanted(flower.id);
    }, []);

    const handleSoilClick = (event: ReactMouseEvent<HTMLDivElement>) => {
        if (phase !== "idle") return;
        const rect = gardenRef.current?.getBoundingClientRect();
        if (!rect) return;
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((rect.bottom - event.clientY) / rect.height) * 100;
        plantAt(x, y);
    };

    const handleClean = () => {
        if (phase !== "idle" || extras.length === 0) return;
        if (reduceMotion) {
            clearFlowers();
            return;
        }
        timeouts.current.forEach((id) => window.clearTimeout(id));
        timeouts.current = [];
        setPhase("sweeping");
        timeouts.current.push(
            window.setTimeout(() => {
                clearFlowers();
                setPhase("idle");
            }, 1100)
        );
    };

    return (
        <div>
            <div className="mb-4">
                <h3 className="font-serif text-xl italic text-foreground sm:text-2xl">
                    {tr("Flower garden", "Jardín de flores")}
                </h3>
            </div>

            <div className="relative">
                <div className="relative rounded-[2.5rem] border-[6px] border-secondary/20 bg-surface p-1.5 shadow-[0_22px_50px_-30px_rgba(40,60,42,0.45)] ring-1 ring-primary/10">
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-2 z-10 rounded-[2rem] border border-dashed border-primary/20"
                    />
                    <div
                        ref={gardenRef}
                        className="relative h-[18rem] overflow-hidden rounded-[1.9rem] sm:h-[20rem] lg:h-[22rem]"
                        style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 12%, var(--color-background))" }}
                    >
                <div aria-hidden="true" className="pointer-events-none absolute right-8 top-6 h-28 w-28 rounded-full bg-accent/25 blur-2xl" />
                <div aria-hidden="true" className="pointer-events-none absolute left-[12%] top-[14%] h-7 w-24 rounded-full bg-surface/70 blur-md" />
                <div aria-hidden="true" className="pointer-events-none absolute right-[28%] top-[22%] h-5 w-16 rounded-full bg-surface/50 blur-md" />

                <svg
                    aria-hidden="true"
                    viewBox="0 0 1200 200"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-x-0 bottom-[44%] h-28 w-full"
                >
                    <path
                        fill="var(--color-secondary)"
                        opacity="0.1"
                        d="M0 200V120c180-50 300 20 480-10s320-60 520-10 200 40 200 40v60Z"
                    />
                    <path
                        fill="var(--color-secondary)"
                        opacity="0.14"
                        d="M0 200V150c160-30 300 10 460-10s300-30 460-10 200 20 280 10v60Z"
                    />
                </svg>

                <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[52%]"
                    style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 28%, var(--color-surface))" }}
                />

                <svg
                    aria-hidden="true"
                    viewBox="0 0 1200 70"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-x-0 bottom-[51%] h-12 w-full"
                >
                    <path
                        fill="var(--color-secondary)"
                        opacity="0.45"
                        d="M0 70V38c60-22 120 8 180-2s120-30 180-10 120 30 180 10 120-30 180-10 120 30 180 10 120-30 180-10 120 22 180 12v22Z"
                    />
                </svg>

                {stones.map((stone, i) => (
                    <span
                        key={i}
                        aria-hidden="true"
                        className="absolute h-2 w-3 rounded-full bg-foreground/10"
                        style={{ left: stone.left, bottom: stone.bottom }}
                    />
                ))}

                <Leaf className="pointer-events-none absolute bottom-0 left-1 h-32 w-32 -rotate-[75deg] text-secondary/35" />
                <Leaf className="pointer-events-none absolute bottom-0 right-2 h-32 w-32 rotate-[80deg] text-secondary/35" />

                <span className="flutter-soft pointer-events-none absolute left-[20%] top-[30%] h-5 w-5 text-primary/60">
                    <Butterfly />
                </span>
                <span
                    className="flutter-soft pointer-events-none absolute right-[22%] top-[42%] h-4 w-4 text-lilac/60"
                    style={{ animationDelay: "-3s" }}
                >
                    <Butterfly />
                </span>

                {pollen.map((dot, i) => (
                    <span
                        key={i}
                        aria-hidden="true"
                        className="twinkle pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-accent/70"
                        style={{ left: dot.left, top: dot.top, animationDelay: dot.delay }}
                    />
                ))}

                <div className="pointer-events-none absolute left-4 top-4 z-[120] max-w-[75%]">
                    <div className="rounded-xl border border-line bg-surface/90 px-3.5 py-2 shadow-[0_12px_30px_-22px_rgba(42,28,34,0.5)] backdrop-blur">
                        <p className="flex items-center gap-2 font-serif text-[0.8rem] italic text-foreground/70">
                            <Flower className="h-3.5 w-3.5 shrink-0 text-primary/70" />
                            {tr("Tap the soil to plant a flower", "Toca la tierra para plantar una flor")}
                        </p>
                    </div>
                </div>

                <div className="absolute inset-0">
                    {flowers.map((flower, i) => {
                        const size = Math.round(clamp(30 + (36 - flower.y) * 0.9, 26, 60));
                        const zIndex = 100 - Math.round(flower.y * 2);
                        const isNew = flower.id === lastPlanted;
                        return (
                            <motion.span
                                key={flower.id}
                                className="absolute block"
                                style={{
                                    left: `${flower.x}%`,
                                    bottom: `${flower.y}%`,
                                    marginLeft: -size / 2,
                                    zIndex,
                                    transformOrigin: "bottom center",
                                }}
                                initial={isNew ? { opacity: 0, scale: 0.2 } : false}
                                animate={
                                    phase === "sweeping"
                                        ? {
                                              opacity: 0,
                                              scale: 0.3,
                                              y: -24,
                                              rotate: flower.x % 2 === 0 ? -12 : 12,
                                          }
                                        : { opacity: 1, scale: 1, y: 0, rotate: 0 }
                                }
                                transition={
                                    phase === "sweeping"
                                        ? { duration: 0.45, delay: (flower.x / 100) * 0.5, ease: EASE }
                                        : { duration: isNew ? 0.65 : 0.35, ease: EASE }
                                }
                            >
                                <span
                                    className="plant-sway block origin-bottom"
                                    style={{
                                        animationDuration: `${4.2 + (i % 4) * 0.5}s`,
                                        animationDelay: `${(i % 6) * 0.25}s`,
                                    }}
                                >
                                    <GardenFlower
                                        species={flower.species}
                                        color={flowerColors[flower.color]}
                                        width={size}
                                    />
                                </span>
                            </motion.span>
                        );
                    })}
                </div>

                <AnimatePresence>
                    {phase === "sweeping" && (
                        <motion.div
                            key="rake"
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-[6%] z-[500] h-24 w-16"
                            initial={{ left: "-16%", rotate: -10, opacity: 0 }}
                            animate={{ left: "112%", rotate: [-10, 6, -10], opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{
                                left: { duration: 1.1, ease: "easeInOut" },
                                rotate: { duration: 0.5, repeat: Infinity, ease: "easeInOut" },
                                opacity: { duration: 0.2 },
                            }}
                        >
                            <Rake className="h-full w-full text-foreground/55" />
                        </motion.div>
                    )}
                </AnimatePresence>

                <div
                    role="presentation"
                    onClick={handleSoilClick}
                    className="absolute inset-x-0 bottom-0 z-[999] h-[52%] cursor-pointer"
                />
                    </div>

                    <Flower className="pointer-events-none absolute -left-2.5 -top-2.5 h-6 w-6 rotate-12 text-primary/80" />
                    <Flower className="pointer-events-none absolute -right-2.5 -top-2.5 h-5 w-5 -rotate-12 text-accent/80" />
                    <Flower className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-5 w-5 -rotate-6 text-lilac/80" />
                    <Flower className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-6 w-6 rotate-6 text-secondary/80" />

                </div>
            </div>

            <div className="mt-4 flex justify-end">
                <button
                    type="button"
                    onClick={handleClean}
                    disabled={extras.length === 0 || phase !== "idle"}
                    aria-busy={phase !== "idle"}
                    className="cursor-pointer rounded-full border border-line px-4 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-foreground/45 transition-colors duration-200 hover:border-primary/40 hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line disabled:hover:text-foreground/45"
                >
                    {phase === "idle" ? tr("Clear garden", "Limpiar jardín") : tr("Clearing…", "Limpiando…")}
                </button>
            </div>
        </div>
    );
}

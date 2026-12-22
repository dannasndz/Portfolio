'use client'
import type { MouseEvent, PointerEvent } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Bloom from "@/components/night/Bloom";
import Fireflies from "@/components/night/Fireflies";
import Meadow from "@/components/night/Meadow";
import PlantedFlowers, { plantFlower, usePlanted } from "@/components/night/PlantedFlowers";
import Butterfly from "@/components/Butterfly";
import { clearFlowers } from "@/lib/gardenStore";
import { useT } from "@/lib/i18n";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const rise = (delay: number) => ({
    initial: { opacity: 0, y: 34, filter: "blur(10px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 1, delay, ease: EASE },
});

/** Glass greenhouse arch whose frame draws itself on load. */
function Greenhouse() {
    const lines = [
        "M30 620 V250 C30 120 122 20 250 20 C378 20 470 120 470 250 V620",
        "M62 620 V254 C62 138 142 54 250 54 C358 54 438 138 438 254 V620",
        "M250 20 V620",
        "M140 62 V620",
        "M360 62 V620",
        "M30 250 H470",
        "M30 440 H470",
        "M8 620 H492",
    ];
    return (
        <svg viewBox="0 0 500 620" aria-hidden="true" className="absolute inset-0 h-full w-full text-foreground/20">
            <path d="M30 620 V250 C30 120 122 20 250 20 C378 20 470 120 470 250 V620 Z" className="fill-lilac/[0.05]" />
            {lines.map((d, i) => (
                <motion.path
                    key={d}
                    d={d}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={i === 0 ? 2.5 : 1}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2.2, delay: 0.2 + i * 0.12, ease: "easeInOut" }}
                />
            ))}
        </svg>
    );
}

export default function Hero() {
    const tr = useT();
    const planted = usePlanted();

    // Pointer parallax for the flower.
    const px = useMotionValue(0);
    const py = useMotionValue(0);
    const sx = useSpring(px, { stiffness: 60, damping: 18 });
    const sy = useSpring(py, { stiffness: 60, damping: 18 });
    const flowerX = useTransform(sx, (v) => v * 36);
    const flowerY = useTransform(sy, (v) => v * 28);
    const glassX = useTransform(sx, (v) => v * -14);
    const tiltX = useTransform(sy, (v) => v * -12);
    const tiltY = useTransform(sx, (v) => v * 12);

    const handlePointer = (event: PointerEvent<HTMLElement>) => {
        const box = event.currentTarget.getBoundingClientRect();
        px.set((event.clientX - box.left) / box.width - 0.5);
        py.set((event.clientY - box.top) / box.height - 0.5);
    };

    const handleClick = (event: MouseEvent<HTMLElement>) => {
        if ((event.target as HTMLElement).closest("a, button")) return;
        const box = event.currentTarget.getBoundingClientRect();
        plantFlower(((event.clientX - box.left) / box.width) * 100);
    };

    const stats = [
        { value: "2×", label: tr("first place at hackathons", "primer lugar en hackatones") },
        { value: "1+", label: tr("year of experience", "año de experiencia") },
        { value: "4", label: tr("featured projects", "proyectos destacados") },
    ];

    return (
        <section
            id="hero"
            onPointerMove={handlePointer}
            onClick={handleClick}
            className="night-sky relative isolate flex min-h-[100svh] items-center overflow-hidden px-6 pb-44 pt-28 sm:px-10"
        >
            <Fireflies count={36} />

            <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                    <motion.p {...rise(0.1)} className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/50 px-4 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-foreground/70 backdrop-blur">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-secondary" />
                        {tr("Software engineer · Baja California", "Ingeniera en software · Baja California")}
                    </motion.p>

                    <h1 className="mt-7 font-serif text-[3.1rem] font-light leading-[0.96] tracking-[-0.02em] text-foreground sm:text-[4.6rem] lg:text-[5.6rem]">
                        <motion.span className="block" {...rise(0.2)}>
                            {tr("I grow ideas", "Cultivo ideas")}
                        </motion.span>
                        <motion.span className="block" {...rise(0.34)}>
                            {tr("that ", "que ")}
                            <em className="text-glam pr-2 font-medium">{tr("bloom", "florecen")}</em>
                        </motion.span>
                        <motion.span className="block" {...rise(0.48)}>
                            {tr("into code.", "en código.")}
                        </motion.span>
                    </h1>

                    <motion.p {...rise(0.62)} className="mt-7 max-w-md text-base leading-relaxed text-foreground/65">
                        {tr(
                            "I'm Danna Sandez. I analyze, design and build digital systems with a focus on frontend and user experience.",
                            "Soy Danna Sandez. Analizo, diseño y construyo sistemas digitales con enfoque en frontend y experiencia de usuario."
                        )}
                    </motion.p>

                    <motion.div {...rise(0.74)} className="mt-8 flex flex-wrap gap-3">
                        <Link href="#projects" className="shine inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-lilac px-7 py-4 text-[0.85rem] font-semibold text-background shadow-[0_18px_40px_-16px_var(--color-primary)] transition-transform duration-300 hover:-translate-y-1">
                            {tr("Visit the greenhouse", "Visitar el invernadero")} <span aria-hidden="true">↓</span>
                        </Link>
                        <Link href="https://www.linkedin.com/in/dannasandez/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/40 px-6 py-4 text-[0.85rem] font-semibold text-foreground/80 backdrop-blur transition-colors hover:border-primary/60 hover:text-primary">
                            LinkedIn <span aria-hidden="true">↗</span>
                        </Link>
                    </motion.div>

                    <motion.dl {...rise(0.9)} className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
                        {stats.map((stat) => (
                            <div key={stat.label} className="flex flex-col-reverse">
                                <dt className="mt-1 max-w-[9rem] text-[0.6rem] font-semibold uppercase leading-relaxed tracking-[0.18em] text-foreground/45">{stat.label}</dt>
                                <dd className="font-serif text-4xl italic text-primary">{stat.value}</dd>
                            </div>
                        ))}
                    </motion.dl>
                </div>

                <div className="relative mx-auto aspect-[500/620] w-full max-w-[440px] [perspective:900px]">
                    <div aria-hidden="true" className="drift absolute left-1/2 top-[14%] h-56 w-56 -translate-x-1/2 rounded-full bg-primary/30 blur-[90px]" />
                    <motion.div style={{ x: glassX }} className="absolute inset-0">
                        <Greenhouse />
                    </motion.div>

                    <motion.div style={{ x: flowerX, y: flowerY, rotateX: tiltX, rotateY: tiltY }} className="absolute inset-x-[6%] top-[12%]">
                        <div className="floaty">
                            <Bloom variant="peony" tone="rose" delay={0.5} className="w-full drop-shadow-[0_0_45px_color-mix(in_srgb,var(--color-primary)_45%,transparent)]" />
                        </div>
                    </motion.div>

                    <div className="flutter-soft absolute -left-2 top-[24%] w-10"><Butterfly className="wingbeat w-full text-lilac" /></div>
                    <div className="flutter-soft absolute right-2 top-[64%] w-8 [animation-delay:-2s]"><Butterfly className="wingbeat w-full text-accent" /></div>

                    <motion.div {...rise(1.6)} className="absolute bottom-[10%] right-0">
                        <div className="floaty rounded-2xl border border-line bg-surface/70 px-4 py-3 shadow-2xl backdrop-blur-xl [animation-delay:-3s]">
                            <p className="text-[0.55rem] font-bold uppercase tracking-[0.2em] text-accent">{tr("1st place", "1er lugar")}</p>
                            <p className="mt-1 font-serif text-lg italic text-foreground">NASA Space Apps</p>
                        </div>
                    </motion.div>
                </div>
            </div>

            <Meadow />
            <PlantedFlowers />

            <div className="absolute bottom-28 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-foreground/50">
                <button type="button" onClick={() => plantFlower(Math.random() * 100)} className="cursor-pointer rounded-full border border-line bg-surface/60 px-4 py-2 backdrop-blur transition-colors hover:border-primary/60 hover:text-primary">
                    ✿ {tr("Click to plant a flower", "Haz clic y planta una flor")}
                </button>
                {planted.length > 0 && (
                    <button type="button" onClick={clearFlowers} className="cursor-pointer rounded-full border border-line bg-surface/60 px-3 py-2 backdrop-blur transition-colors hover:text-primary">
                        {tr("Clear", "Limpiar")} ({planted.length})
                    </button>
                )}
            </div>
        </section>
    );
}

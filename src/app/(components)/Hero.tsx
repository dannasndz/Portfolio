'use client'
import { motion } from "motion/react";
import Blossom, { herbarium, type BlossomProps } from "@/components/herbarium/Blossom";
import SectionButton from "@/components/SectionButton";
import { useT } from "@/lib/i18n";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const rise = (delay: number, y = 50) => ({
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
});

const { cream, rose, deep, pink, blush, sage, ochre } = herbarium;

// Positions are the flower centres. From `lg` up they follow the 1440×900 Figma frame;
// below that the flowers move to the corners so they never cover the text.
const flowers: BlossomProps[] = [
    { size: 500, petals: 10, outer: pink, inner: rose, heart: ochre, delay: 0.2,
        className: "left-[-2%] top-[15%] w-[34vw] lg:left-[-0.7%] lg:top-[47.8%] lg:w-[min(34.7vw,55.6vh)]" },
    { size: 470, petals: 8, outer: rose, inner: pink, heart: cream, delay: 0.35, reverse: true,
        className: "left-[102%] top-[17%] w-[32vw] lg:left-[101.5%] lg:top-[36.7%] lg:w-[min(32.6vw,52.2vh)]" },
    { size: 380, petals: 12, outer: ochre, inner: cream, heart: deep, delay: 0.55, reverse: true,
        className: "left-[9%] top-[98%] w-[52vw] max-w-[360px] lg:left-[13.2%] lg:top-[98.9%] lg:w-[min(26.4vw,42.2vh)] lg:max-w-none" },
    { size: 430, petals: 10, outer: blush, inner: deep, heart: ochre, delay: 0.7,
        className: "left-[91%] top-[98%] w-[56vw] max-w-[390px] lg:left-[86.1%] lg:top-[98.7%] lg:w-[min(29.9vw,47.8vh)] lg:max-w-none" },
    { size: 120, petals: 6, outer: rose, inner: blush, heart: ochre, delay: 1.1,
        className: "hidden lg:block lg:left-[18.2%] lg:top-[21.1%] lg:w-[min(8.3vw,13.3vh)]" },
    { size: 96, petals: 8, outer: ochre, inner: cream, heart: rose, delay: 1.3, reverse: true,
        className: "hidden lg:block lg:left-[79.9%] lg:top-[19.8%] lg:w-[min(6.7vw,10.7vh)]" },
    { size: 130, petals: 8, outer: sage, inner: cream, heart: ochre, delay: 1.5,
        className: "left-[39%] top-[96%] w-[15vw] max-w-[110px] lg:left-[29.2%] lg:top-[93.6%] lg:w-[min(9vw,14.4vh)] lg:max-w-none" },
    { size: 100, petals: 6, outer: rose, inner: blush, heart: cream, delay: 1.7, reverse: true,
        className: "left-[61%] top-[96%] w-[12vw] max-w-[90px] lg:left-[70.3%] lg:top-[94.4%] lg:w-[min(6.9vw,11.1vh)] lg:max-w-none" },
];

export default function Hero() {
    const tr = useT();

    return (
        <section
            id="hero"
            className="relative isolate flex min-h-[max(100svh,640px)] items-center justify-center overflow-hidden bg-background px-6 pb-48 pt-32 text-center lg:pb-12 lg:pt-24"
        >
            {flowers.map((flower, i) => (
                <Blossom key={i} {...flower} />
            ))}

            <div className="relative z-10 flex flex-col items-center">
                <motion.p {...rise(0.3, 30)} className="max-w-xs font-mono text-[0.68rem] font-medium uppercase leading-relaxed tracking-[0.14em] text-primary sm:max-w-none sm:text-sm">
                    {tr("Full-stack engineer  ·  Baja California, México", "Ingeniera full-stack  ·  Baja California, México")}
                </motion.p>

                <h1 className="mt-5 font-serif leading-none tracking-[-0.02em] text-foreground">
                    <motion.span {...rise(0.45)} className="block text-[12vw] lg:text-[min(9.4vw,15.1vh)]">
                        {tr("Software that", "Software que")}
                    </motion.span>
                    <motion.span {...rise(0.7, 90)} className="block pr-[0.04em] text-[31vw] italic leading-[0.95] text-primary sm:text-[26vw] lg:text-[min(16.7vw,26.7vh)]">
                        {tr("blooms.", "florece.")}
                    </motion.span>
                </h1>

                <motion.p {...rise(1, 30)} className="mt-5 max-w-[32rem] text-base leading-relaxed text-foreground/80 sm:text-xl">
                    {tr(
                        "I analyze, design and build web and mobile systems with the people who will use them in mind.",
                        "Analizo, diseño y construyo sistemas web y móviles pensando en las personas que van a usarlos."
                    )}
                </motion.p>

                <motion.div {...rise(1.2, 30)} className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                    <SectionButton section="projects" className="inline-flex items-center gap-2 rounded-full bg-foreground px-8 py-4 text-base font-semibold text-background transition-colors duration-200 hover:bg-primary">
                        {tr("View projects", "Ver proyectos")} <span aria-hidden="true">→</span>
                    </SectionButton>
                    <a href="/cv.pdf" download className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-foreground/60 bg-background/60 px-8 py-4 text-base font-semibold text-foreground transition-colors duration-200 hover:border-primary hover:text-primary">
                        {tr("Download CV", "Descargar CV")} <span aria-hidden="true">↓</span>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}

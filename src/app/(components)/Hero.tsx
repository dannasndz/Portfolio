'use client'
import Link from "next/link";
import { motion } from "motion/react";
import HangingVines from "@/components/HangingVines";
import InteractiveGarden from "@/components/InteractiveGarden";
import Flower from "@/components/Flower";
import { useT } from "@/lib/i18n";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay, ease: EASE },
});

export default function Hero() {
    const tr = useT();

    return (
        <section
            id="hero"
            className="relative isolate overflow-hidden bg-background px-6 pt-24 pb-16 sm:px-10 sm:pt-28 lg:px-8 lg:pt-28"
        >
            <div
                aria-hidden="true"
                className="drift pointer-events-none absolute -right-24 top-6 h-[45vh] w-[38vw] rounded-full bg-primary/10 blur-[150px]"
            />

            <HangingVines className="pointer-events-none absolute -left-2 top-0 h-52 w-36 opacity-80 sm:h-64 sm:w-44" />
            <HangingVines className="pointer-events-none absolute -right-2 top-0 h-52 w-36 -scale-x-100 opacity-80 sm:h-64 sm:w-44" />

            <div className="relative mx-auto grid w-full max-w-6xl items-start gap-14 lg:grid-cols-12 lg:gap-8">
                {/* Text */}
                <div className="flex flex-col items-start text-left lg:col-span-7 lg:pr-4">
                    <motion.div
                        className="flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-foreground/55"
                        {...fadeUp(0.05)}
                    >
                        <Flower className="h-3.5 w-3.5 text-primary/70" />
                        {tr("Software Engineer ", "Ingeniera en software")}
                    </motion.div>

                    <h1 className="mt-5 font-black leading-[0.95] tracking-tight text-foreground text-[2.4rem] min-[380px]:text-[2.8rem] sm:text-[3.6rem] lg:text-[4rem]">
                        <motion.span className="block" {...fadeUp(0.12)}>
                            {tr("I build ", "Construyo ")}
                            <span className="font-serif font-medium italic text-primary">
                                {tr("experiences", "experiencias")}
                            </span>
                        </motion.span>
                        <motion.span className="block" {...fadeUp(0.2)}>
                            {tr("that come alive", "digitales que")}
                        </motion.span>
                        <motion.span className="block" {...fadeUp(0.28)}>
                            {tr("with ", "florecen con ")}
                            <span className="font-serif font-medium italic text-primary">
                                {tr("logic", "lógica")}
                            </span>
                            .
                        </motion.span>
                    </h1>

                    <motion.p
                        className="mt-6 max-w-md text-[0.92rem] leading-relaxed text-foreground/60 sm:text-base"
                        {...fadeUp(0.36)}
                    >
                        {tr(
                            "Software analysis and design specialist. Passionate about building digital systems with a frontend and user-experience focus.",
                            "Especialista en análisis y diseño de software. Apasionada por construir sistemas digitales con enfoque en frontend y experiencia de usuario."
                        )}
                    </motion.p>

                    <motion.div
                        className="mt-8 flex flex-wrap items-center gap-3"
                        {...fadeUp(0.44)}
                    >
                        <Link
                            href="#projects"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-[0.85rem] font-semibold text-background shadow-[0_16px_34px_-18px_var(--color-primary)] transition-colors duration-200 hover:bg-secondary"
                        >
                            {tr("Explore my work", "Explorar mi trabajo")}
                            <span aria-hidden="true">→</span>
                        </Link>

                        <Link
                            href="https://www.linkedin.com/in/dannasandez/"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-background/60 px-5 py-3.5 text-[0.85rem] font-semibold text-foreground/70 transition-colors duration-200 hover:border-primary/40 hover:text-primary"
                        >
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-[0.5rem] font-bold leading-none text-primary">
                                in
                            </span>
                            LinkedIn
                        </Link>
                    </motion.div>
                </div>

                {/* Garden */}
                <motion.div
                    className="flex flex-col lg:col-span-5"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
                >
                    <InteractiveGarden />
                </motion.div>
            </div>
        </section>
    );
}

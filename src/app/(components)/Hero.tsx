'use client'
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import ShinyText from "@/components/ShinyText";
import MonoLabel from "@/components/MonoLabel";
import Sparkles from "@/components/Sparkles";
import Marquee from "@/components/Marquee";
import Petals from "@/components/Petals";
import Flower from "@/components/Flower";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const stats = [
    { value: "+1", label: "año de experiencia" },
    { value: "4", label: "proyectos destacados" },
    { value: "2", label: "primeros lugares" },
];

const ribbon = [
    "diseño",
    "frontend",
    "detalle",
    "experiencia",
    "creatividad",
    "precisión",
];

const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay, ease: EASE },
});

export default function Hero() {
    return (
        <section
            id="hero"
            className="relative isolate overflow-hidden bg-background px-6 pt-28 pb-14 sm:px-10 sm:pt-32 lg:px-8 lg:pt-36"
        >
            <div
                aria-hidden="true"
                className="drift pointer-events-none absolute -right-28 top-4 h-[55vh] w-[42vw] rounded-full bg-primary/15 blur-[150px]"
            />
            <div
                aria-hidden="true"
                className="drift pointer-events-none absolute -left-24 bottom-10 h-[48vh] w-[38vw] rounded-full bg-lilac/15 blur-[150px]"
            />

            <Image
                src="/Lirio.png"
                alt=""
                aria-hidden="true"
                width={1007}
                height={977}
                className="pointer-events-none absolute -left-16 bottom-0 z-0 w-[45vw] max-w-[380px] -scale-x-100 opacity-[0.07] sm:-left-20 lg:w-auto lg:max-w-none"
            />

            <Petals className="z-0" />

            <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 pb-16 lg:grid-cols-12 lg:gap-10 lg:pb-20">
                {/* Text */}
                <div className="order-last flex flex-col items-start text-left lg:order-first lg:col-span-7 lg:pr-4">
                    <motion.div {...fadeUp(0.1)}>
                        <MonoLabel>Ingeniera en software</MonoLabel>
                    </motion.div>

                    <h1 className="mt-6 font-black leading-[0.94] tracking-tight text-foreground text-[2.6rem] min-[380px]:text-[3rem] sm:text-[4rem] md:text-[4.8rem] lg:text-[4.2rem] xl:text-[5rem]">
                        <motion.span className="block" {...fadeUp(0.18)}>
                            Construyo
                        </motion.span>
                        <motion.span className="block" {...fadeUp(0.26)}>
                            <ShinyText
                                text="experiencias"
                                speed={3}
                                delay={0}
                                color="var(--color-primary)"
                                shineColor="#ffffff"
                                spread={120}
                                direction="left"
                                yoyo={false}
                                pauseOnHover={false}
                                disabled={false}
                                className="block font-serif text-[1.05em] font-medium italic leading-[0.98]"
                            />
                        </motion.span>
                        <motion.span className="mt-1 block sm:mt-2" {...fadeUp(0.34)}>
                            digitales que
                        </motion.span>
                        <motion.span className="mt-1 block sm:mt-2" {...fadeUp(0.42)}>
                            florecen con{" "}
                            <span className="font-serif italic text-primary">lógica</span>.
                        </motion.span>
                    </h1>

                    <motion.p
                        className="mt-6 max-w-md text-[0.92rem] leading-relaxed text-foreground/60 sm:text-base"
                        {...fadeUp(0.5)}
                    >
                        Especialista en análisis y diseño de software. Apasionada por
                        construir sistemas digitales con enfoque en frontend y
                        experiencia de usuario.
                    </motion.p>

                    <motion.div
                        className="mt-8 flex flex-row flex-wrap items-center gap-3 sm:gap-4"
                        {...fadeUp(0.58)}
                    >
                        <Link
                            href="#projects"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-neon px-6 py-3.5 text-[0.85rem] font-semibold text-background shadow-[0_16px_34px_-18px_var(--color-primary)] transition-transform duration-200 hover:-translate-y-0.5 sm:px-8"
                        >
                            Explorar mi trabajo
                            <span aria-hidden="true">→</span>
                        </Link>
                        <Link
                            href="https://www.linkedin.com/in/dannasandez/"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-background/60 px-6 py-3.5 text-[0.85rem] font-semibold text-foreground/70 backdrop-blur transition-colors duration-200 hover:border-primary/40 hover:text-primary sm:px-8"
                        >
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-[0.5rem] font-bold leading-none text-primary">
                                in
                            </span>
                            LinkedIn
                        </Link>
                    </motion.div>

                    <motion.dl
                        className="mt-12 grid w-full max-w-md grid-cols-3 gap-4 border-t border-line pt-6"
                        {...fadeUp(0.66)}
                    >
                        {stats.map((stat) => (
                            <div key={stat.label}>
                                <dt className="font-serif text-2xl font-medium italic text-primary sm:text-3xl">
                                    {stat.value}
                                </dt>
                                <dd className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-foreground/45">
                                    {stat.label}
                                </dd>
                            </div>
                        ))}
                    </motion.dl>
                </div>

                {/* Portrait */}
                <motion.div
                    className="order-first flex items-center justify-center lg:order-last lg:col-span-5 lg:justify-end"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.3, ease: EASE }}
                >
                    <div className="relative w-full max-w-sm">
                        <Sparkles className="-left-3 top-2 h-6 w-6" />

                        <Image
                            src="/Lirio.png"
                            alt=""
                            aria-hidden="true"
                            width={1007}
                            height={977}
                            className="pointer-events-none absolute -right-12 -top-12 w-40 opacity-30"
                        />
                        <Flower className="twinkle absolute -right-3 -top-3 h-10 w-10 text-primary/70" />
                        <Flower className="floaty absolute -left-5 bottom-24 h-7 w-7 text-accent/70" />

                        <div
                            aria-hidden="true"
                            className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-primary/25 via-lilac/20 to-transparent blur-2xl"
                        />

                        <div className="relative overflow-hidden rounded-[2.75rem] border border-line/70 bg-gradient-to-b from-surface to-background-secondary/40 p-2 shadow-[0_30px_70px_-40px_rgba(42,28,34,0.5)]">
                            <Image
                                src="/me.jpeg"
                                alt="Danna Sandez"
                                width={480}
                                height={560}
                                priority
                                className="h-[23rem] w-full rounded-[2.25rem] object-cover object-top min-[380px]:h-[25rem] sm:h-[27rem] lg:h-[29rem]"
                            />
                        </div>

                        <div className="absolute -bottom-6 -left-4 rounded-2xl border border-line/70 bg-surface/90 px-4 py-3 shadow-[0_16px_36px_-22px_rgba(42,28,34,0.5)] backdrop-blur">
                            <p className="flex items-center gap-2 text-[0.72rem] font-semibold text-foreground">
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/60" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                                </span>
                                Abierta a nuevos retos
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>

            <div className="relative mx-auto max-w-6xl overflow-hidden border-y border-line/70">
                <Marquee items={ribbon} className="py-4" />
            </div>
        </section>
    );
}

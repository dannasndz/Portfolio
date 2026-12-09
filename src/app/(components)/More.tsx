'use client'
import CircularGallery from '@/components/CircularGallery'
import SplitText from '@/components/SplitText'
import WindowFrame from '@/components/WindowFrame'
import MonoLabel from '@/components/MonoLabel'
import StatusChip from '@/components/StatusChip'
import Reveal from '@/components/Reveal'
import Flower from '@/components/Flower'
import Image from 'next/image'
import { useTheme } from 'next-themes'
import { useSyncExternalStore } from 'react'

const subscribe = () => () => {};
const useMounted = () => useSyncExternalStore(subscribe, () => true, () => false);

const galleryItems = [
    { image: '/img1.jpeg', text: 'ICPC' },
    { image: '/img2.jpeg', text: 'Coder Bloom' },
    { image: '/img3.jpeg', text: '1er Lugar - NASA Space Apps Challenge' },
    { image: '/img4.jpeg', text: 'SheShips' },
    { image: '/img5.jpeg', text: '1er Lugar - Coder Bloom' },
]

const skills = ["Análisis & diseño", "React", "Next.js", "TypeScript", "UX / UI", "Figma"]

const highlights = [
    {
        title: "Análisis & diseño de software",
        text: "Más de un año traduciendo necesidades en sistemas claros, mantenibles y pensados para crecer.",
    },
    {
        title: "Hackatones & competencias",
        text: "Primeros lugares en NASA Space Apps Challenge y Coder Bloom, donde el trabajo en equipo importa tanto como el código.",
    },
    {
        title: "Frontend con intención",
        text: "Interfaces accesibles, cuidadas al detalle y centradas en las personas que las usan.",
    },
]

const splitProps = {
    tag: "span" as const,
    delay: 45,
    duration: 1.15,
    ease: "power3.out",
    splitType: "chars" as const,
    from: { opacity: 0, y: 40 },
    to: { opacity: 1, y: 0 },
    threshold: 0.1,
    rootMargin: "-100px",
    textAlign: "left" as const,
}

export default function More() {
    const { resolvedTheme } = useTheme()
    const mounted = useMounted()
    const galleryTextColor = mounted && resolvedTheme === 'dark' ? '#f0a3b8' : '#c2185b'

    return (
        <section
            id="about"
            className="relative overflow-hidden bg-background px-6 py-20 sm:px-10 sm:py-28 lg:px-8">
            <div
                aria-hidden="true"
                className="drift pointer-events-none absolute -left-24 top-24 h-[40vh] w-[34vw] rounded-full bg-lilac/12 blur-[140px]"
            />

            <Image
                src="/Lirio.png"
                alt=""
                aria-hidden="true"
                width={1007}
                height={977}
                className="pointer-events-none absolute -right-14 top-16 z-0 w-[34vw] max-w-[320px] opacity-[0.08]"
            />
            <Flower className="twinkle pointer-events-none absolute right-8 top-24 z-0 h-8 w-8 text-primary/50" />

            <div className="relative mx-auto max-w-6xl">
                <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
                    <div className="lg:col-span-5">
                        <Reveal>
                            <MonoLabel className="mb-5">Sobre mí</MonoLabel>

                            <h2 className="text-[2.2rem] font-black leading-[1.02] tracking-tight text-foreground sm:text-[3rem] md:text-[3.6rem] lg:text-[3.4rem]">
                                <SplitText text="Hola, soy" className="text-foreground" {...splitProps} />
                                <br />
                                <SplitText
                                    text="Danna"
                                    className="font-serif font-medium italic text-primary"
                                    {...splitProps}
                                />
                                <SplitText text=" Sandez" className="text-foreground" {...splitProps} />
                            </h2>

                            <p className="mt-6 max-w-md text-[0.92rem] leading-relaxed text-foreground/60 sm:text-base">
                                Cuento con <strong className="font-semibold text-foreground">más de un año</strong> de
                                experiencia en <strong className="font-semibold text-foreground">análisis y diseño de
                                software</strong>, desarrollando sistemas web y móviles. He participado en{" "}
                                <strong className="font-semibold text-foreground">hackatones</strong> y{" "}
                                <strong className="font-semibold text-primary">competencias de programación</strong>,
                                lo que ha fortalecido mi pensamiento lógico y mi capacidad de resolver problemas complejos.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-2">
                                {skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-foreground/55 transition-colors duration-200 hover:border-primary/40 hover:text-primary"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </Reveal>
                    </div>

                    <div className="lg:col-span-7">
                        <Reveal delay={0.12}>
                            <WindowFrame
                                title="Trayectoria"
                                right={<StatusChip tone="lilac">en curso</StatusChip>}
                                bodyClassName="divide-y divide-line/70"
                            >
                                {highlights.map((item, i) => (
                                    <div
                                        key={item.title}
                                        className="group flex gap-5 px-5 py-6 transition-colors duration-200 hover:bg-foreground/[0.02] sm:gap-7 sm:px-6"
                                    >
                                        <span className="font-serif text-2xl font-medium italic text-primary/40 transition-colors duration-300 group-hover:text-primary">
                                            0{i + 1}
                                        </span>
                                        <div>
                                            <h3 className="text-base font-bold tracking-tight text-foreground sm:text-lg">
                                                {item.title}
                                            </h3>
                                            <p className="mt-2 text-[0.88rem] leading-relaxed text-foreground/55 sm:text-[0.92rem]">
                                                {item.text}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </WindowFrame>
                        </Reveal>
                    </div>
                </div>
            </div>

            <Reveal className="relative mx-auto mt-16 max-w-6xl sm:mt-20" delay={0.1}>
                <WindowFrame
                    title="Galería"
                    right={
                        <span className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-foreground/40">
                            desliza para explorar
                        </span>
                    }
                >
                    <div className="relative h-[46vh] min-h-[320px] max-h-[560px] lg:h-[600px]">
                        <CircularGallery
                            items={galleryItems}
                            bend={1}
                            textColor={galleryTextColor}
                            borderRadius={0.05}
                            scrollEase={0.05}
                            scrollSpeed={2}
                            font="italic 600 28px Playfair Display"
                        />
                    </div>
                </WindowFrame>
            </Reveal>
        </section>
    )
}

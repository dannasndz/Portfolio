'use client'
import Flower from "@/components/Flower";
import { useT } from "@/lib/i18n";

function Track({ items, reverse }: { items: string[]; reverse?: boolean }) {
    return (
    <div className="animate-marquee flex w-max" style={{ animationDirection: reverse ? "reverse" : "normal" }}>
        {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
                {[...items, ...items].map((word, i) => (
                    <li key={i} className="flex items-center gap-6 pr-6 font-serif text-2xl italic">
                        {word}
                        <Flower className="h-4 w-4 text-current opacity-60" />
                    </li>
                ))}
            </ul>
        ))}
    </div>
);
}

export default function Ribbon() {
    const tr = useT();
    const words = [tr("Analysis & design", "Análisis & diseño"), "React", "Next.js", "TypeScript", "UX / UI", "Figma", "React Native", "Tailwind CSS"];
    const back = [tr("Usability", "Usabilidad"), tr("Prototypes", "Prototipos"), "UML", "Hackathons", "Frontend", "Full-Stack"];

    return (
        <div className="relative z-10 -mb-8 overflow-hidden py-10">
            <div className="-mx-6 -rotate-2 bg-gradient-to-r from-primary via-lilac to-secondary py-4 text-background shadow-2xl">
                <Track items={words} />
            </div>
            <div className="-mx-6 -mt-3 rotate-1 border-y border-line bg-surface/90 py-3 text-foreground/60 backdrop-blur">
                <Track items={back} reverse />
            </div>
        </div>
    );
}

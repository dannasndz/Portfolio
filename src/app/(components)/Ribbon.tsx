'use client'
import Flower from "@/components/Flower";
import { useT } from "@/lib/i18n";

export default function Ribbon() {
    const tr = useT();
    const words = [
        tr("NASA Space Apps · first place", "NASA Space Apps · primer lugar"),
        tr("Coder Bloom · first place", "Coder Bloom · primer lugar"),
        "React", "Next.js", "TypeScript", "React Native", "Tailwind CSS", "UX / UI", "Figma",
        tr("Analysis & design", "Análisis & diseño"),
        tr("Usability", "Usabilidad"),
        "UML",
    ];

    return (
        <div className="relative z-10 overflow-hidden bg-band py-4 text-band-foreground">
            <div className="animate-marquee flex w-max" style={{ animationDuration: "90s" }}>
                {[0, 1].map((copy) => (
                    <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
                        {[...words, ...words].map((word, i) => (
                            <li key={i} className="flex items-center gap-7 pr-7 font-serif text-2xl italic sm:text-3xl">
                                {word}
                                <Flower className="h-4 w-4 text-neon" />
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
        </div>
    );
}

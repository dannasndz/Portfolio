"use client";

import Link from "next/link";
import { useT } from "@/lib/i18n";

const navItems = [
    { href: "#projects", sectionId: "projects" },
    { href: "#about", sectionId: "about" },
    { href: "#contact", sectionId: "contact" },
];

export default function Footer() {
    const year = new Date().getFullYear();
    const tr = useT();
    const labels: Record<string, string> = {
        projects: tr("Projects", "Proyectos"),
        about: tr("About", "Sobre mí"),
        contact: tr("Contact", "Contacto"),
    };

    return (
        <footer className="bg-band text-band-foreground">
            <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-10 lg:px-14">
                <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
                    <Link href="#hero" className="font-serif text-4xl italic leading-none transition-opacity hover:opacity-80">
                        Danna Sandez
                    </Link>

                    <nav className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-semibold">
                        {navItems.map((item) => (
                            <Link key={item.href} href={item.href} className="underline-offset-8 hover:underline">
                                {labels[item.sectionId]}
                            </Link>
                        ))}
                        <a href="https://www.linkedin.com/in/dannasandez/" target="_blank" rel="noreferrer" className="underline-offset-8 hover:underline">
                            LinkedIn ↗
                        </a>
                        <a href="https://github.com/dannasndz" target="_blank" rel="noreferrer" className="underline-offset-8 hover:underline">
                            GitHub ↗
                        </a>
                    </nav>
                </div>

                <div aria-hidden="true" className="mt-8 h-[5px] border-y border-t-band-foreground/35 border-b-band-foreground/15" />

                <div className="mt-6 flex flex-col gap-2 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-band-foreground/65 sm:flex-row sm:justify-between">
                    <p>
                        © {year} Danna Sandez · {tr("Made with dedication and lots of coffee.", "Hecho con dedicación y mucho café.")}
                    </p>
                    <p>{tr("Baja California · Remote", "Baja California · Remoto")}</p>
                </div>
            </div>
        </footer>
    );
}

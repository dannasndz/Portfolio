"use client";

import Link from "next/link";
import Flower from "@/components/Flower";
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
        <footer className="border-t border-line bg-background transition-colors duration-300">
            <div className="mx-auto max-w-6xl px-6 py-10 sm:px-10 lg:px-8">
                <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
                    <Link
                        href="#hero"
                        className="group flex items-center gap-2.5 transition-opacity duration-200 hover:opacity-85"
                    >
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/20 bg-gradient-to-br from-primary/15 to-lilac/20 transition-transform duration-300 group-hover:-rotate-12">
                            <Flower className="h-4 w-4" />
                        </span>
                        <span className="font-serif text-base italic text-foreground">
                            Danna Sandez
                        </span>
                    </Link>

                    <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-[0.82rem] font-medium text-foreground/55 transition-colors duration-200 hover:text-primary"
                            >
                                {labels[item.sectionId]}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2.5">
                        <a
                            href="https://www.linkedin.com/in/dannasandez/"
                            target="_blank"
                            rel="noreferrer"
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-foreground/50 transition-colors duration-200 hover:border-primary/40 hover:text-primary"
                            aria-label="LinkedIn"
                        >
                            <span className="text-[0.6rem] font-bold leading-none">in</span>
                        </a>
                        <a
                            href="https://github.com/dannasndz"
                            target="_blank"
                            rel="noreferrer"
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-foreground/50 transition-colors duration-200 hover:border-primary/40 hover:text-primary"
                            aria-label="GitHub"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
                            </svg>
                        </a>
                    </div>
                </div>

                <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-line pt-6 text-[0.75rem] text-foreground/40 sm:flex-row sm:items-center">
                    <p>
                        © {year} Danna Sandez · {tr("Made with", "Hecho con")}{" "}
                        <span className="font-serif italic text-primary">{tr("dedication", "dedicación")}</span>
                        {tr(" and lots of coffee.", " y mucho café.")}
                    </p>
                    <p className="text-[0.66rem] font-semibold uppercase tracking-[0.2em]">
                        {tr("Baja California · Remote", "Baja California · Remoto")}
                    </p>
                </div>
            </div>
        </footer>
    );
}

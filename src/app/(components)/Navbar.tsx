"use client";

import Link from "next/link";
import { useState, useEffect, useCallback } from "react";
import { motion } from "motion/react";
import ThemeToggle from "@/components/ThemeButton";
import LanguageToggle from "@/components/LanguageToggle";
import Flower from "@/components/Flower";
import { useLang, useT } from "@/lib/i18n";

const navItems = [
    { href: "#projects", sectionId: "projects" },
    { href: "#about", sectionId: "about" },
    { href: "#contact", sectionId: "contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState<string>("");
    const lang = useLang();
    const tr = useT();

    const labels: Record<string, string> = {
        projects: tr("Projects", "Proyectos"),
        about: tr("About", "Sobre mí"),
        contact: tr("Contact", "Contacto"),
    };

    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) setIsOpen(false);
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [isOpen]);

    useEffect(() => {
        const sectionIds = navItems.map(item => item.sectionId);
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter(e => e.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

                if (visible.length > 0) {
                    setActiveSection(visible[0].target.id);
                }
            },
            { rootMargin: "-40% 0px -40% 0px", threshold: [0, 0.25, 0.5] }
        );

        sectionIds.forEach(id => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    const handleNavClick = useCallback((sectionId: string) => {
        setActiveSection(sectionId);
        setIsOpen(false);
    }, []);

    return (
        <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
            <motion.nav
                initial={{ opacity: 0, y: -18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-line/70 bg-background/75 py-2 pl-2.5 pr-2 shadow-[0_18px_45px_-30px_rgba(42,28,34,0.45)] backdrop-blur-xl transition-colors duration-300 sm:pl-3.5 sm:pr-3"
            >
                <Link
                    href="#hero"
                    onClick={() => { setActiveSection(""); setIsOpen(false); }}
                    className="group flex shrink-0 items-center gap-2.5"
                >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/20 bg-gradient-to-br from-primary/15 to-lilac/20 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-105">
                        <Flower className="h-5 w-5" />
                    </span>
                    <span className="flex flex-col leading-none">
                        <span className="font-serif text-base italic text-foreground">
                            Danna Sandez
                        </span>
                        <span className="mt-1 hidden text-[0.55rem] font-semibold uppercase tracking-[0.24em] text-foreground/40 sm:block">
                            {tr("Software & design", "Software & diseño")}
                        </span>
                    </span>
                </Link>

                <div className="hidden items-center gap-1 md:flex">
                    {navItems.map((item) => {
                        const isActive = activeSection === item.sectionId;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => handleNavClick(item.sectionId)}
                                className={`group relative rounded-full px-4 py-2 text-[0.9rem] font-medium transition-colors duration-200 ${
                                    isActive
                                        ? "text-primary"
                                        : "text-foreground/60 hover:text-foreground"
                                }`}
                            >
                                {labels[item.sectionId]}
                                <span
                                    className={`absolute inset-x-4 -bottom-0.5 h-px origin-left rounded-full bg-primary transition-transform duration-300 ${
                                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                                    }`}
                                />
                            </Link>
                        );
                    })}
                </div>

                <div className="hidden items-center gap-2 md:flex">
                    <LanguageToggle />
                    <a
                        href="/cv.pdf"
                        download
                        className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-primary to-neon px-4 py-2 text-[0.78rem] font-semibold text-background shadow-[0_10px_24px_-14px_var(--color-primary)] transition-transform duration-200 hover:-translate-y-0.5"
                    >
                        CV
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
                            <path d="M10.75 2.75a.75.75 0 0 0-1.5 0v8.614L6.295 8.235a.75.75 0 1 0-1.09 1.03l4.25 4.5a.75.75 0 0 0 1.09 0l4.25-4.5a.75.75 0 0 0-1.09-1.03l-2.955 3.129V2.75Z" />
                            <path d="M3.5 12.75a.75.75 0 0 0-1.5 0v2.5A2.75 2.75 0 0 0 4.75 18h10.5A2.75 2.75 0 0 0 18 15.25v-2.5a.75.75 0 0 0-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5Z" />
                        </svg>
                    </a>
                    <ThemeToggle />
                </div>

                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line text-foreground transition-colors duration-200 hover:border-primary/50 hover:text-primary md:hidden"
                    aria-label={isOpen ? tr("Close menu", "Cerrar menú") : tr("Open menu", "Abrir menú")}
                    aria-expanded={isOpen}
                >
                    <div className="flex w-4 flex-col items-center gap-[5px]">
                        <span className={`block h-[1.5px] w-full bg-current transition-all duration-300 ${isOpen ? "translate-y-[6.5px] rotate-45" : ""}`} />
                        <span className={`block h-[1.5px] w-full bg-current transition-all duration-300 ${isOpen ? "opacity-0" : ""}`} />
                        <span className={`block h-[1.5px] w-full bg-current transition-all duration-300 ${isOpen ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
                    </div>
                </button>
            </motion.nav>

            {/* Mobile menu */}
            <div
                className={`mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-line/80 bg-background/95 shadow-[0_20px_50px_-24px_rgba(42,28,34,0.4)] backdrop-blur-xl transition-all duration-300 md:hidden ${
                    isOpen ? "max-h-96 opacity-100" : "pointer-events-none max-h-0 border-transparent opacity-0"
                }`}
            >
                <div className="flex flex-col gap-1 p-4">
                    {navItems.map((item) => {
                        const isActive = activeSection === item.sectionId;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => handleNavClick(item.sectionId)}
                                className={`rounded-2xl px-4 py-3 text-base font-medium transition-colors duration-200 ${
                                    isActive
                                        ? "bg-primary/10 text-primary"
                                        : "text-foreground/70 hover:bg-foreground/[0.04] hover:text-foreground"
                                }`}
                            >
                                {labels[item.sectionId]}
                            </Link>
                        );
                    })}
                    <div className="mt-2 flex items-center gap-3 border-t border-line px-2 pt-4">
                        <a
                            href="/cv.pdf"
                            download
                            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-primary to-neon px-4 py-2 text-[0.78rem] font-semibold text-background"
                        >
                            CV
                            <span aria-hidden="true">↓</span>
                        </a>
                        <ThemeToggle />
                        <LanguageToggle />
                    </div>
                </div>
            </div>
        </header>
    );
}

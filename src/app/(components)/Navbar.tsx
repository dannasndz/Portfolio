"use client";

import Link from "next/link";
import { useState, useEffect, useCallback, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import ThemeToggle from "@/components/ThemeButton";
import LanguageToggle from "@/components/LanguageToggle";
import { useLang, useT } from "@/lib/i18n";

const navItems = [
    { href: "#projects", sectionId: "projects" },
    { href: "#about", sectionId: "about" },
    { href: "#contact", sectionId: "contact" },
];

const subscribeScroll = (notify: () => void) => {
    window.addEventListener("scroll", notify, { passive: true });
    return () => window.removeEventListener("scroll", notify);
};

export default function Navbar() {
    const scrolled = useSyncExternalStore(subscribeScroll, () => window.scrollY > 24, () => false);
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
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
                scrolled || isOpen ? "bg-background/90 backdrop-blur-xl" : "bg-transparent"
            }`}
        >
            <motion.nav
                initial={{ opacity: 0, y: -18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14"
            >
                <div className={`flex items-center justify-between gap-4 transition-[height] duration-300 ${scrolled ? "h-16" : "h-20 lg:h-[88px]"}`}>
                    <Link
                        href="#hero"
                        onClick={() => { setActiveSection(""); setIsOpen(false); }}
                        className="flex shrink-0 items-baseline gap-10"
                    >
                        <span className="font-serif text-[1.7rem] italic leading-none text-foreground lg:text-[2rem]">
                            Danna Sandez
                        </span>
                        <span className="hidden font-mono text-[0.72rem] uppercase text-foreground/55 xl:block">
                            {tr("Digital herbarium · vol. 2026", "Herbario digital · vol. 2026")}
                        </span>
                    </Link>

                    <div className="hidden items-center gap-6 md:flex">
                        <div className="flex items-center gap-6 lg:gap-9">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => handleNavClick(item.sectionId)}
                                    className={`text-[0.95rem] font-semibold underline-offset-8 transition-colors duration-200 hover:text-primary ${
                                        activeSection === item.sectionId ? "text-primary underline" : "text-foreground"
                                    }`}
                                >
                                    {labels[item.sectionId]}
                                </Link>
                            ))}
                        </div>
                        <LanguageToggle />
                        {scrolled && (
                            <a href="/cv.pdf" download className="rounded-full bg-foreground px-4 py-2 text-[0.78rem] font-semibold text-background transition-colors hover:bg-primary">
                                CV ↓
                            </a>
                        )}
                        <ThemeToggle />
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-foreground/30 text-foreground transition-colors duration-200 hover:border-primary/50 hover:text-primary md:hidden"
                        aria-label={isOpen ? tr("Close menu", "Cerrar menú") : tr("Open menu", "Abrir menú")}
                        aria-expanded={isOpen}
                    >
                        <div className="flex w-4 flex-col items-center gap-[5px]">
                            <span className={`block h-[1.5px] w-full bg-current transition-all duration-300 ${isOpen ? "translate-y-[6.5px] rotate-45" : ""}`} />
                            <span className={`block h-[1.5px] w-full bg-current transition-all duration-300 ${isOpen ? "opacity-0" : ""}`} />
                            <span className={`block h-[1.5px] w-full bg-current transition-all duration-300 ${isOpen ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
                        </div>
                    </button>
                </div>

                {/* Double rule, as on a herbarium sheet */}
                <div aria-hidden="true" className="h-[5px] border-y border-t-foreground/35 border-b-foreground/15" />
            </motion.nav>

            {/* Mobile menu */}
            <div
                className={`mx-4 mt-2 overflow-hidden rounded-3xl border border-line/80 bg-background/95 shadow-[0_20px_50px_-24px_rgba(42,28,34,0.4)] backdrop-blur-xl transition-all duration-300 md:hidden ${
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

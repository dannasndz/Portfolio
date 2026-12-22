"use client";

import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/** Scrolls to a section of the home page without adding a # to the URL. */
export function scrollToSection(id: string) {
    const section = document.getElementById(id);
    if (!section) {
        window.location.assign("/");
        return;
    }
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth" });

    // Keyboard users continue from the section, as they would after following a link.
    section.tabIndex = -1;
    section.style.outline = "none";
    section.focus({ preventScroll: true });
}

interface SectionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    section: string;
}

export default function SectionButton({ section, className, onClick, ...props }: SectionButtonProps) {
    return (
        <button
            type="button"
            className={cn("cursor-pointer", className)}
            onClick={(event) => {
                onClick?.(event);
                // Wait a frame so an open mobile menu has released the page scroll.
                requestAnimationFrame(() => requestAnimationFrame(() => scrollToSection(section)));
            }}
            {...props}
        />
    );
}

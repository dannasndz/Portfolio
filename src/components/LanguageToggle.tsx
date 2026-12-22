"use client";

import { cn } from "@/lib/utils";
import { setLang, useLang, type Lang } from "@/lib/i18n";

const options: { id: Lang; label: string }[] = [
    { id: "en", label: "EN" },
    { id: "es", label: "ES" },
];

export default function LanguageToggle() {
    const lang = useLang();

    return (
        <div
            role="group"
            aria-label="Language"
            className="flex items-center rounded-full border border-line bg-background/60 p-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.08em]"
        >
            {options.map((option) => {
                const active = lang === option.id;
                return (
                    <button
                        key={option.id}
                        type="button"
                        onClick={() => setLang(option.id)}
                        aria-pressed={active}
                        className={cn(
                            "cursor-pointer rounded-full px-2 py-1 transition-colors duration-200",
                            active
                                ? "bg-primary text-background"
                                : "text-foreground/50 hover:text-foreground"
                        )}
                    >
                        {option.label}
                    </button>
                );
            })}
        </div>
    );
}

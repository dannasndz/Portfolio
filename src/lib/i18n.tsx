"use client";

import { useSyncExternalStore } from "react";

export type Lang = "en" | "es";

const KEY = "danna-lang";
const listeners = new Set<() => void>();

export function getLangSnapshot(): Lang {
    if (typeof window === "undefined") return "en";
    try {
        return window.localStorage.getItem(KEY) === "es" ? "es" : "en";
    } catch {
        return "en";
    }
}

export function getLangServerSnapshot(): Lang {
    return "en";
}

export function subscribeLang(listener: () => void): () => void {
    listeners.add(listener);
    const onStorage = (event: StorageEvent) => {
        if (event.key === KEY) listener();
    };
    window.addEventListener("storage", onStorage);
    return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", onStorage);
    };
}

export function setLang(lang: Lang) {
    try {
        window.localStorage.setItem(KEY, lang);
    } catch {
        void 0;
    }
    if (typeof document !== "undefined") {
        document.documentElement.lang = lang;
    }
    listeners.forEach((listener) => listener());
}

export function useLang(): Lang {
    return useSyncExternalStore(subscribeLang, getLangSnapshot, getLangServerSnapshot);
}

export function useT() {
    const lang = useLang();
    return (en: string, es: string) => (lang === "en" ? en : es);
}

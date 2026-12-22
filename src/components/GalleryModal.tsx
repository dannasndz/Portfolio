"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import Flower from "./Flower";
import { galleryEn, type GalleryEvent } from "@/data/gallery";
import { useLang, useT } from "@/lib/i18n";

const subscribe = () => () => {};
const useMounted = () => useSyncExternalStore(subscribe, () => true, () => false);

interface GalleryModalProps {
    event: GalleryEvent | null;
    onClose: () => void;
}

export default function GalleryModal({ event: baseEvent, onClose }: GalleryModalProps) {
    const closeRef = useRef<HTMLButtonElement>(null);
    const mounted = useMounted();
    const lang = useLang();
    const tr = useT();
    const event = baseEvent
        ? lang === "en"
            ? { ...baseEvent, ...galleryEn[baseEvent.id] }
            : baseEvent
        : null;

    useEffect(() => {
        if (!baseEvent) return;
        closeRef.current?.focus();
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", onKey);
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = previous;
        };
    }, [baseEvent, onClose]);

    if (!mounted) return null;

    return createPortal(
        <AnimatePresence>
            {event && (
                <motion.div
                    key={event.id}
                    className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                >
                    <div
                        aria-hidden="true"
                        onClick={onClose}
                        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
                    />

                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby={`gallery-${event.id}-title`}
                        initial={{ opacity: 0, y: 26, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 16, scale: 0.98 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="relative flex max-h-[88vh] w-full max-w-lg flex-col overflow-hidden rounded-md border border-foreground/25 bg-surface shadow-[0_50px_120px_-40px_rgba(42,28,34,0.5)]"
                    >
                        <button
                            ref={closeRef}
                            type="button"
                            onClick={onClose}
                            aria-label={tr("Close", "Cerrar")}
                            className="absolute right-4 top-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-background/80 text-foreground/60 backdrop-blur transition-colors duration-200 hover:border-primary/50 hover:text-primary"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                                <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
                            </svg>
                        </button>

                        <div className="relative aspect-[16/10] w-full shrink-0">
                            <Image
                                src={event.image}
                                alt={event.title}
                                fill
                                sizes="(max-width: 1024px) 100vw, 32rem"
                                className="object-cover"
                            />
                        </div>

                        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain">
                            <div className="relative px-7 py-6">
                                <Flower className="pointer-events-none absolute -right-3 -top-3 h-16 w-16 text-primary/10" />

                                {event.result && (
                                    <span className="inline-flex items-center gap-1.5 rounded-md border border-accent/50 bg-accent/10 px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-[0.12em] text-foreground">
                                        <Flower className="h-3 w-3" />
                                        {event.result}
                                    </span>
                                )}

                                <h3
                                    id={`gallery-${event.id}-title`}
                                    className="mt-2 font-serif text-3xl font-medium italic text-foreground"
                                >
                                    {event.title}
                                </h3>
                                <p className="mt-1 text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-primary/80">
                                    {event.subtitle}
                                </p>
                                <p className="mt-3 break-words text-[0.92rem] leading-relaxed text-foreground/60">
                                    {event.description}
                                </p>

                                {(event.role || event.date || event.result) && (
                                    <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-line/60 pt-5 sm:grid-cols-2">
                                        {event.role && (
                                            <div>
                                                <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-foreground/40">
                                                    {tr("Role", "Participación")}
                                                </dt>
                                                <dd className="mt-1 text-[0.85rem] text-foreground/70">
                                                    {event.role}
                                                </dd>
                                            </div>
                                        )}
                                        {event.date && (
                                            <div>
                                                <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-foreground/40">
                                                    {tr("Date", "Fecha")}
                                                </dt>
                                                <dd className="mt-1 text-[0.85rem] text-foreground/70">
                                                    {event.date}
                                                </dd>
                                            </div>
                                        )}
                                        {event.result && (
                                            <div>
                                                <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-foreground/40">
                                                    {tr("Result", "Resultado")}
                                                </dt>
                                                <dd className="mt-1 text-[0.85rem] font-semibold text-primary">
                                                    {event.result}
                                                </dd>
                                            </div>
                                        )}
                                    </dl>
                                )}

                                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                                    {event.link && (
                                        <Link
                                            href={event.link}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-[0.85rem] font-semibold text-background shadow-[0_16px_34px_-18px_var(--color-primary)] transition-colors duration-200 hover:bg-secondary"
                                        >
                                            {tr("See more", "Ver más")}
                                            <span aria-hidden="true">↗</span>
                                        </Link>
                                    )}
                                   
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
}

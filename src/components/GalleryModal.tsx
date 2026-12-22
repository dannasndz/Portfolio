"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import Blossom, { herbarium } from "@/components/herbarium/Blossom";
import Seal from "@/components/herbarium/Seal";
import Tape from "@/components/herbarium/Tape";
import { inkButton } from "@/components/herbarium/styles";
import { galleryEn, galleryEvents, type GalleryEvent } from "@/data/gallery";
import { useLang, useT } from "@/lib/i18n";
import { rich } from "@/lib/rich";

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

    const figure = event ? galleryEvents.findIndex((item) => item.id === event.id) + 1 : 0;
    const record = event
        ? [
              { term: tr("Role", "Participación"), value: event.role },
              { term: tr("Date", "Fecha"), value: event.date },
              { term: tr("Result", "Resultado"), value: event.result },
          ].filter((row) => row.value)
        : [];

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
                        initial={{ opacity: 0, y: 40, rotate: -2 }}
                        animate={{ opacity: 1, y: 0, rotate: 0 }}
                        exit={{ opacity: 0, y: 20, rotate: 1 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="relative w-full max-w-lg border border-foreground/25 bg-surface p-3 shadow-[0_50px_120px_-40px_rgba(35,32,28,0.7)] md:max-w-4xl"
                    >
                        <Tape className="-left-4 -top-3 z-10 -rotate-[24deg]" />

                        <button
                            ref={closeRef}
                            type="button"
                            onClick={onClose}
                            aria-label={tr("Close", "Cerrar")}
                            className="absolute -right-2 -top-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-foreground text-background shadow-lg transition-colors duration-200 hover:bg-primary"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="h-4 w-4">
                                <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
                            </svg>
                        </button>

                        <div className="grid max-h-[84vh] overflow-y-auto overscroll-contain border border-foreground/15 md:grid-cols-[0.9fr_1.1fr]">
                            <figure className="flex flex-col p-4 md:border-r md:border-foreground/15 md:p-6">
                                <div className="relative aspect-[4/3] w-full overflow-hidden border border-foreground/20 md:aspect-[4/5]">
                                    <Image src={event.image} alt={event.title} fill sizes="(max-width: 768px) 100vw, 26rem" className="object-cover" style={{ objectPosition: event.focus }} />
                                    {event.result && <Seal label={event.result} className="right-3 top-3" />}
                                </div>
                                <figcaption className="mt-3 flex items-baseline justify-between gap-3 border-t border-foreground/20 pt-3">
                                    <span className="font-serif text-xl italic text-foreground">Fig. {figure}</span>
                                    <span className="font-mono text-[0.68rem] uppercase text-foreground/60">{tr("By", "Por")} D. Sandez</span>
                                </figcaption>
                            </figure>

                            <div className="flex flex-col justify-center px-5 pb-8 pt-2 md:px-9 md:py-10">
                                <p className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.12em] text-primary">{event.subtitle}</p>
                                <h3 id={`gallery-${event.id}-title`} className="mt-3 font-serif text-4xl leading-none text-foreground sm:text-5xl">
                                    {event.title}
                                </h3>
                                <p className="mt-5 break-words text-[0.95rem] leading-relaxed text-foreground/75">{rich(event.description)}</p>

                                {record.length > 0 && (
                                    <dl className="mt-6 border-t border-foreground/20">
                                        {record.map((row) => (
                                            <div key={row.term} className="grid grid-cols-[7.5rem_1fr] items-baseline gap-2 border-b border-foreground/20 py-2.5">
                                                <dt className="font-mono text-[0.68rem] uppercase text-primary">{row.term}</dt>
                                                <dd className="text-sm text-foreground/80">{row.value}</dd>
                                            </div>
                                        ))}
                                    </dl>
                                )}

                                {event.link && (
                                    <Link href={event.link} target="_blank" rel="noreferrer" className={`${inkButton} mt-7 self-start px-6 py-3 text-sm`}>
                                        {tr("See more", "Ver más")} <span aria-hidden="true">↗</span>
                                    </Link>
                                )}
                            </div>
                        </div>

                        {/* Winners get a flower pinned to the sheet */}
                        {event.result && (
                            <Blossom petals={10} outer={herbarium.pink} inner={herbarium.rose} heart={herbarium.ochre} size={150} delay={0.3}
                                className="left-full top-full z-10 w-24 md:w-32" />
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
}

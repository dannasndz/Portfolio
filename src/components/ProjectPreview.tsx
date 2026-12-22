"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import Seal from "@/components/herbarium/Seal";
import Tape from "@/components/herbarium/Tape";
import { inkButton, outlineButton } from "@/components/herbarium/styles";
import { useT } from "@/lib/i18n";

interface ProjectPreviewProps {
    title: string;
    image: string;
    /** Looping screen recording; `image` is its poster. */
    video?: string;
    /** Stamped on the corner of the picture. */
    award?: string;
    tagline: string;
    number: string;
    href: string;
    repo?: string;
}

const frame = "aspect-[8/5] h-auto w-full border border-foreground/20 object-cover";

/** The project's recording or screenshot; click it to see it large. */
export default function ProjectPreview({ title, image, video, award, tagline, number, href, repo }: ProjectPreviewProps) {
    const tr = useT();
    const reduceMotion = useReducedMotion();
    const dialog = useRef<HTMLDialogElement>(null);
    const [open, setOpen] = useState(false);
    const alt = tr(`${title} preview`, `Vista previa de ${title}`);

    const show = () => {
        setOpen(true);
        document.body.style.overflow = "hidden";
        dialog.current?.showModal();
    };

    return (
        <div className="relative w-full">
            {/* Holds the picture to the sheet by its top corners */}
            <Tape className="-left-11 -top-4 z-10 -rotate-[38deg]" />
            <Tape className="-right-11 -top-4 z-10 rotate-[38deg]" />
            <button
                type="button"
                onClick={show}
                aria-label={tr(`Enlarge ${title} preview`, `Ampliar la vista de ${title}`)}
                className="group relative block w-full cursor-zoom-in shadow-[0_18px_36px_-24px_rgba(35,32,28,0.8)]"
            >
                {video ? (
                    <video src={video} poster={image} autoPlay={!reduceMotion} muted loop playsInline preload="metadata" className={frame} />
                ) : (
                    <Image src={image} alt={alt} width={1200} height={750} sizes="(min-width: 1024px) 420px, 90vw" className={frame} />
                )}
                <span aria-hidden="true" className="absolute bottom-2 right-2 rounded-full bg-foreground px-3 py-1 font-mono text-[0.65rem] uppercase text-background opacity-80 transition-opacity group-hover:opacity-100">
                    {tr("Enlarge", "Ampliar")} ⤢
                </span>
            </button>
            {award && <Seal label={award} className="-bottom-12 -left-5 z-10 bg-surface shadow-md" />}

            {/* A native modal: it handles Escape and keeps the focus inside */}
            <dialog
                ref={dialog}
                aria-label={alt}
                onClose={() => {
                    setOpen(false);
                    document.body.style.overflow = "";
                }}
                onClick={(event) => {
                    if (event.target === event.currentTarget) event.currentTarget.close();
                }}
                // The width also follows the height, so the whole sheet fits the screen.
                className="herb-sheet m-auto w-[min(92vw,1100px,calc((100vh-25.5rem)*1.6+5rem))] min-w-[min(92vw,30rem)] max-w-none overflow-visible border border-foreground/25 bg-surface p-3 text-left shadow-[0_50px_120px_-40px_rgba(35,32,28,0.8)] backdrop:bg-black/70 backdrop:backdrop-blur-sm"
            >
                <Tape className="-left-6 -top-3 -rotate-[30deg]" />
                <Tape className="-bottom-3 -left-6 rotate-[30deg]" />
                <button
                    type="button"
                    onClick={() => dialog.current?.close()}
                    aria-label={tr("Close", "Cerrar")}
                    className="absolute -right-3 -top-4 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-foreground text-lg text-background shadow-lg transition-colors hover:bg-primary"
                >
                    ✕
                </button>

                <div className="max-h-[88vh] overflow-y-auto border border-foreground/15 px-4 py-5 sm:px-8 sm:py-6">
                    <header className="text-center">
                        <h4 className="font-serif text-4xl leading-none text-foreground sm:text-5xl">{title}</h4>
                        <p className="mt-2 font-serif text-xl italic text-primary">{tagline}</p>
                    </header>

                    <div className="relative mt-5 border border-foreground/20">
                        {open &&
                            (video ? (
                                <video src={video} poster={image} controls autoPlay muted loop playsInline className="aspect-[8/5] w-full" />
                            ) : (
                                <Image src={image} alt={alt} width={1200} height={750} sizes="92vw" className="aspect-[8/5] h-auto w-full object-contain" />
                            ))}
                        {award && <Seal label={award} className="-right-3 -top-12 z-10 h-20 w-20 rotate-12 bg-surface shadow-md sm:-right-8 sm:-top-8 sm:h-24 sm:w-24" />}
                    </div>

                    <footer className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-foreground/20 pt-4">
                        <p className="flex flex-wrap items-baseline gap-x-3">
                            <span className="font-serif text-xl italic text-foreground">{tr("Bloom", "Flor")} N.º {number}</span>
                            <span className="font-mono text-[0.68rem] uppercase text-foreground/60">{tr("By", "Por")} D. Sandez</span>
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <a href={href} target="_blank" rel="noreferrer" className={`${inkButton} px-5 py-2.5 text-sm`}>
                                {tr("View project", "Ver proyecto")} <span aria-hidden="true">↗</span>
                            </a>
                            {repo && (
                                <a href={repo} target="_blank" rel="noreferrer" className={`${outlineButton} px-5 py-2.5 text-sm`}>
                                    {tr("View code", "Ver código")} <span aria-hidden="true">↗</span>
                                </a>
                            )}
                        </div>
                    </footer>
                </div>
            </dialog>
        </div>
    );
}

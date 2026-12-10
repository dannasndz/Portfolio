"use client";

import Link from "next/link";
import Image from "next/image";
import MonoLabel from "@/components/MonoLabel";
import Reveal from "@/components/Reveal";
import Sparkles from "@/components/Sparkles";
import Flower from "@/components/Flower";
import { useT } from "@/lib/i18n";

export default function Contact() {
    const tr = useT();
    return (
        <section
            id="contact"
            className="relative overflow-hidden bg-background-secondary/40 px-6 py-20 sm:px-10 sm:py-28 lg:px-8 lg:py-32"
        >
            <div
                aria-hidden="true"
                className="drift pointer-events-none absolute left-1/2 top-0 h-[50vh] w-[60vw] -translate-x-1/2 rounded-full bg-primary/15 blur-[150px]"
            />

            <Image
                src="/Lirio.png"
                alt=""
                aria-hidden="true"
                width={1007}
                height={977}
                className="pointer-events-none absolute -bottom-10 -left-10 z-0 w-[40vw] max-w-[340px] -scale-x-100 opacity-[0.08]"
            />

            <Reveal className="relative mx-auto max-w-4xl">
                <div className="relative overflow-hidden rounded-[2.5rem] border border-line/80 bg-gradient-to-b from-surface to-background-secondary/40 px-6 py-14 text-center shadow-[0_40px_90px_-50px_rgba(42,28,34,0.45)] backdrop-blur sm:px-14 sm:py-20">
                    <Sparkles className="right-6 top-8 h-6 w-6" />
                    <Flower className="pointer-events-none absolute -bottom-6 right-10 h-16 w-16 text-primary/15" />

                    <div className="flex justify-center">
                        <MonoLabel>{tr("Let's talk", "Hablemos")}</MonoLabel>
                    </div>

                    <h2 className="mt-6 text-[2rem] font-black leading-[1.08] tracking-tight text-foreground sm:text-[3rem] md:text-[3.5rem] lg:text-[4rem]">
                        {tr("Do you have an idea or project", "¿Tienes una idea o proyecto")}
                        <br />
                        <span className="font-serif font-medium italic text-glam">
                            {tr("in mind", "en mente")}
                        </span>
                        ?
                    </h2>

                    <p className="mx-auto mt-5 max-w-md text-[0.95rem] leading-relaxed text-foreground/60 sm:mt-6 sm:text-lg">
                        {tr(
                            "I would love to work on it. Let's talk and bring it to life.",
                            "Me encantaría trabajar en ello. Conversemos y hagamos que cobre vida."
                        )}
                    </p>

                    <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:mt-12 sm:flex-row sm:gap-3">
                        <Link
                            href="https://mail.google.com/mail/?view=cm&to=dannasandez0@gmail.com"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-neon px-7 py-3.5 text-[0.85rem] font-semibold text-background shadow-[0_16px_34px_-18px_var(--color-primary)] transition-transform duration-200 hover:-translate-y-0.5 sm:w-auto"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                                <path d="M3 4a2 2 0 0 0-2 2v1.161l8.441 4.221a1.25 1.25 0 0 0 1.118 0L19 7.162V6a2 2 0 0 0-2-2H3Z" />
                                <path d="m19 8.839-7.77 3.885a2.75 2.75 0 0 1-2.46 0L1 8.839V14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.839Z" />
                            </svg>
                            {tr("Send email", "Enviar correo")}
                        </Link>

                        <Link
                            href="https://www.linkedin.com/in/dannasandez/"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-line bg-background/60 px-7 py-3.5 text-[0.85rem] font-semibold text-foreground/70 backdrop-blur transition-colors duration-200 hover:border-primary/40 hover:text-primary sm:w-auto"
                        >
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-[0.5rem] font-bold leading-none text-primary">
                                in
                            </span>
                            LinkedIn
                        </Link>

                        <Link
                            href="https://github.com/dannasndz"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-line bg-background/60 px-7 py-3.5 text-[0.85rem] font-semibold text-foreground/70 backdrop-blur transition-colors duration-200 hover:border-primary/40 hover:text-primary sm:w-auto"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
                            </svg>
                            GitHub
                        </Link>
                    </div>

                    <p className="mt-8 flex items-center justify-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-foreground/40">
                        <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/60" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                        </span>
                        {tr("Available to collaborate", "Disponible para colaborar")}
                    </p>
                </div>
            </Reveal>
        </section>
    );
}

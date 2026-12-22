"use client";

import Link from "next/link";
import Reveal from "@/components/Reveal";
import Fireflies from "@/components/night/Fireflies";
import Heading from "@/components/night/Heading";
import Meadow from "@/components/night/Meadow";
import { useT } from "@/lib/i18n";

export default function Contact() {
    const tr = useT();
    return (
        <section id="contact" className="relative overflow-hidden bg-background px-6 pb-52 pt-28 sm:px-10">
            <Fireflies count={30} />

            <div aria-hidden="true" className="floaty absolute left-1/2 top-16 h-40 w-40 -translate-x-1/2 rounded-full bg-gradient-to-br from-[#fff6dc] to-accent opacity-90 shadow-[0_0_120px_30px_color-mix(in_srgb,var(--color-accent)_35%,transparent)]" />

            <Reveal className="relative z-10 mx-auto max-w-4xl pt-32 text-center">
                <Heading eyebrow={tr("Let's talk", "Hablemos")} title={tr("Shall we plant", "¿Plantamos una")} accent={tr("an idea?", "idea?")} />
                <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-foreground/60">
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
            </Reveal>

            <Meadow count={30} />
        </section>
    );
}

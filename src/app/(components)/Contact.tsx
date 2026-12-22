"use client";

import Link from "next/link";
import Blossom, { herbarium } from "@/components/herbarium/Blossom";
import PlateHeading from "@/components/herbarium/PlateHeading";
import { inkButton, outlineButton } from "@/components/herbarium/styles";
import Reveal from "@/components/Reveal";
import { useT } from "@/lib/i18n";

const { cream, rose, deep, pink, blush, ochre } = herbarium;

export default function Contact() {
    const tr = useT();
    const button = "w-full px-7 py-4 text-sm sm:w-auto";

    return (
        <section id="contact" className="relative overflow-hidden border-t border-foreground/20 bg-background px-6 pb-56 pt-32 text-center sm:px-10 lg:py-40">
            {/* The corner flowers close the page the way the hero opens it */}
            <Blossom petals={10} outer={pink} inner={rose} heart={ochre} size={420} whenVisible className="left-[4%] top-full w-[52vw] max-w-[420px]" />
            <Blossom petals={8} outer={rose} inner={pink} heart={cream} size={420} whenVisible reverse delay={0.15} className="left-[96%] top-full w-[52vw] max-w-[420px]" />
            <Blossom petals={12} outer={ochre} inner={cream} heart={deep} size={240} whenVisible reverse delay={0.3} className="hidden lg:block lg:left-0 lg:top-[14%] lg:w-52" />
            <Blossom petals={10} outer={blush} inner={deep} heart={ochre} size={260} whenVisible delay={0.45} className="hidden lg:block lg:left-full lg:top-[24%] lg:w-60" />

            <div className="relative z-10">
                <PlateHeading plate="V" label={tr("Let's talk", "Hablemos")} title={tr("Shall we plant", "¿Plantamos una")} accent={tr("an idea?", "idea?")} />

                <Reveal delay={0.1}>
                    <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-foreground/75">
                        {tr(
                            "I love collaborating. Bring your seed: a project, an idea, or just a chat, and we'll see how it grows.",
                            "Me encanta colaborar. Trae tu semilla: un proyecto, una idea o una simple plática, y vemos cómo crece."
                        )}
                    </p>

                    <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                        <Link href="https://mail.google.com/mail/?view=cm&to=dannasandez0@gmail.com" target="_blank" rel="noreferrer" className={`${inkButton} ${button}`}>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                                <path d="M3 4a2 2 0 0 0-2 2v1.161l8.441 4.221a1.25 1.25 0 0 0 1.118 0L19 7.162V6a2 2 0 0 0-2-2H3Z" />
                                <path d="m19 8.839-7.77 3.885a2.75 2.75 0 0 1-2.46 0L1 8.839V14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.839Z" />
                            </svg>
                            {tr("Send email", "Enviar correo")}
                        </Link>
                        <Link href="https://www.linkedin.com/in/dannasandez/" target="_blank" rel="noreferrer" className={`${outlineButton} ${button}`}>
                            LinkedIn <span aria-hidden="true">↗</span>
                        </Link>
                        <Link href="https://github.com/dannasndz" target="_blank" rel="noreferrer" className={`${outlineButton} ${button}`}>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
                            </svg>
                            GitHub
                        </Link>
                    </div>

                    <p className="mt-8 flex items-center justify-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.12em] text-foreground/60">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary/60" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
                        </span>
                        {tr("Available to collaborate", "Disponible para colaborar")}
                    </p>
                </Reveal>
            </div>
        </section>
    );
}

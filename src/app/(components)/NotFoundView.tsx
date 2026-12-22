"use client";

import Link from "next/link";
import Blossom, { herbarium } from "@/components/herbarium/Blossom";
import MotionPreferences from "@/components/herbarium/MotionPreferences";
import Tape from "@/components/herbarium/Tape";
import { inkButton } from "@/components/herbarium/styles";
import { useT } from "@/lib/i18n";

const { cream, rose, deep, pink, blush, ochre } = herbarium;

export default function NotFoundView() {
    const tr = useT();

    return (
        <MotionPreferences>
            <section className="relative isolate flex min-h-[max(100svh,640px)] items-center justify-center overflow-hidden bg-background px-6 pb-16 pt-32 text-center">
                <Blossom size={380} petals={12} outer={ochre} inner={cream} heart={deep} delay={0.5} reverse
                    className="left-[2%] top-[96%] -z-10 w-[44vw] max-w-[340px]" />
                <Blossom size={430} petals={10} outer={blush} inner={deep} heart={ochre} delay={0.7}
                    className="left-[98%] top-[96%] -z-10 w-[46vw] max-w-[360px]" />

                <div className="relative w-full max-w-2xl border border-foreground/25 bg-surface p-3">
                    <Tape className="-left-4 -top-4 -rotate-[24deg]" />
                    <Tape className="-right-4 -top-4 rotate-[24deg]" />
                    <div className="flex flex-col items-center border border-foreground/15 px-5 py-10 sm:px-10">
                        {/* The flower stands in for the zero */}
                        <div role="img" aria-label="404" className="flex items-center font-serif text-[9rem] leading-none text-foreground sm:text-[13rem]">
                            <span aria-hidden="true">4</span>
                            <span aria-hidden="true" className="relative mx-1 inline-block h-[0.7em] w-[0.7em]">
                                <Blossom size={300} petals={10} outer={pink} inner={rose} heart={ochre} delay={0.2} className="left-1/2 top-1/2 w-full" />
                            </span>
                            <span aria-hidden="true">4</span>
                        </div>

                        <h1 className="mt-4 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
                            {tr("This page never", "Esta página nunca")}{" "}
                            <span className="italic text-primary">{tr("bloomed.", "floreció.")}</span>
                        </h1>
                        <p className="mt-4 max-w-md leading-relaxed text-foreground/75">
                            {tr(
                                "The bloom you're looking for isn't in this herbarium. It may have moved, or the address has a typo.",
                                "La flor que buscas no está en este herbario. Quizá cambió de lugar o la dirección tiene un error."
                            )}
                        </p>
                        <Link href="/" className={`${inkButton} mt-8 px-8 py-4 text-base`}>
                            <span aria-hidden="true">←</span> {tr("Back to the garden", "Volver al jardín")}
                        </Link>
                    </div>
                </div>
            </section>
        </MotionPreferences>
    );
}

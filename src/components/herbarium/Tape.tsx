import { cn } from "@/lib/utils";

/** A strip of paper tape holding something to the sheet. */
export default function Tape({ className }: { className?: string }) {
    return <span aria-hidden="true" className={cn("pointer-events-none absolute z-10 h-7 w-24 bg-[#d9b779]/70", className)} />;
}

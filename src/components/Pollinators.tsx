import { cn } from "@/lib/utils";

interface PollinatorsProps {
    className?: string;
}

function Butterfly({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className={cn("wingbeat h-full w-full", className)}
        >
            <ellipse cx="8" cy="9" rx="5" ry="6" opacity="0.7" transform="rotate(-18 8 9)" />
            <ellipse cx="16" cy="9" rx="5" ry="6" opacity="0.7" transform="rotate(18 16 9)" />
            <ellipse cx="8.5" cy="16" rx="3.8" ry="4.8" opacity="0.5" transform="rotate(18 8.5 16)" />
            <ellipse cx="15.5" cy="16" rx="3.8" ry="4.8" opacity="0.5" transform="rotate(-18 15.5 16)" />
            <rect x="11.4" y="5" width="1.2" height="15" rx="0.6" />
        </svg>
    );
}

const flyers = [
    { className: "left-[10%] top-[16%] h-5 w-5 text-primary/50", delay: "0s" },
    { className: "right-[14%] top-[34%] h-4 w-4 text-lilac/50", delay: "-4s" },
    { className: "left-[26%] top-[58%] h-3.5 w-3.5 text-accent/50", delay: "-8s" },
];

export default function Pollinators({ className }: PollinatorsProps) {
    return (
        <div
            aria-hidden="true"
            className={cn("pointer-events-none absolute inset-0 hidden overflow-hidden md:block", className)}
        >
            {flyers.map((flyer, i) => (
                <span
                    key={i}
                    className={cn("flutter absolute", flyer.className)}
                    style={{ animationDelay: flyer.delay }}
                >
                    <Butterfly />
                </span>
            ))}
        </div>
    );
}

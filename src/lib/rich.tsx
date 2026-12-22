/** Renders **marked** fragments of a copy string in bold. */
export function rich(text: string) {
    return text.split("**").map((part, i) =>
        i % 2 ? <strong key={i} className="font-semibold text-foreground">{part}</strong> : part
    );
}

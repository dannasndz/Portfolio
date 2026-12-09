export type FlowerSpecies = "daisy" | "tulip" | "lily" | "rose";
export type FlowerColor = "rose" | "lilac" | "gold" | "sage" | "white";

export type GardenFlower = {
    id: string;
    x: number;
    y: number;
    species: FlowerSpecies;
    color: FlowerColor;
};

export const flowerColors: Record<FlowerColor, string> = {
    rose: "var(--color-primary)",
    lilac: "var(--color-lilac)",
    gold: "var(--color-accent)",
    sage: "var(--color-secondary)",
    white: "#fff8f5",
};

export const flowerSpecies: { id: FlowerSpecies; label: string }[] = [
    { id: "daisy", label: "Margarita" },
    { id: "tulip", label: "Tulipán" },
    { id: "lily", label: "Lirio" },
    { id: "rose", label: "Rosa" },
];

export const baseFlowers: GardenFlower[] = [
    { id: "base-1", x: 6, y: 12, species: "daisy", color: "white" },
    { id: "base-2", x: 13, y: 24, species: "tulip", color: "rose" },
    { id: "base-3", x: 20, y: 9, species: "lily", color: "lilac" },
    { id: "base-4", x: 28, y: 28, species: "rose", color: "gold" },
    { id: "base-5", x: 35, y: 14, species: "daisy", color: "rose" },
    { id: "base-6", x: 42, y: 31, species: "tulip", color: "white" },
    { id: "base-7", x: 50, y: 20, species: "lily", color: "sage" },
    { id: "base-8", x: 58, y: 10, species: "daisy", color: "lilac" },
    { id: "base-9", x: 64, y: 27, species: "rose", color: "rose" },
    { id: "base-10", x: 72, y: 16, species: "tulip", color: "gold" },
    { id: "base-11", x: 80, y: 30, species: "daisy", color: "white" },
    { id: "base-12", x: 88, y: 12, species: "lily", color: "rose" },
    { id: "base-13", x: 94, y: 23, species: "rose", color: "lilac" },
    { id: "base-14", x: 10, y: 33, species: "rose", color: "sage" },
    { id: "base-15", x: 24, y: 19, species: "daisy", color: "gold" },
    { id: "base-16", x: 46, y: 7, species: "tulip", color: "lilac" },
    { id: "base-17", x: 68, y: 34, species: "lily", color: "white" },
    { id: "base-18", x: 86, y: 32, species: "tulip", color: "rose" },
];

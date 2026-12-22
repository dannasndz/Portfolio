import { baseFlowers, type FlowerColor, type FlowerSpecies, type GardenFlower } from "@/data/garden";

const STORAGE_KEY = "danna-garden-extra-flowers";
const MAX_FLOWERS = 40;
const listeners = new Set<() => void>();

const validSpecies: FlowerSpecies[] = ["daisy", "tulip", "lily", "rose"];
const validColors: FlowerColor[] = ["rose", "lilac", "gold", "sage", "white"];

function isFlower(value: unknown): value is GardenFlower {
    if (!value || typeof value !== "object") return false;
    const flower = value as Partial<GardenFlower>;
    return (
        typeof flower.id === "string" &&
        typeof flower.x === "number" &&
        typeof flower.y === "number" &&
        validSpecies.includes(flower.species as FlowerSpecies) &&
        validColors.includes(flower.color as FlowerColor)
    );
}

export function parseFlowers(json: string): GardenFlower[] {
    try {
        const data = JSON.parse(json);
        if (!Array.isArray(data)) return [];
        return data.filter(isFlower);
    } catch {
        return [];
    }
}

export function getSnapshot(): string {
    if (typeof window === "undefined") return "[]";
    try {
        return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
    } catch {
        return "[]";
    }
}

export function getServerSnapshot(): string {
    return "[]";
}

export function subscribe(listener: () => void): () => void {
    listeners.add(listener);
    const onStorage = (event: StorageEvent) => {
        if (event.key === STORAGE_KEY) listener();
    };
    window.addEventListener("storage", onStorage);
    return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", onStorage);
    };
}

function emit() {
    listeners.forEach((listener) => listener());
}

function write(flowers: GardenFlower[]) {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(flowers));
    } catch {
        void 0;
    }
    emit();
}

export function addFlower(flower: GardenFlower) {
    const current = parseFlowers(getSnapshot()).filter(
        (item) => !baseFlowers.some((base) => base.id === item.id)
    );
    const next = [...current, flower].slice(-MAX_FLOWERS);
    write(next);
}

export function clearFlowers() {
    write([]);
}

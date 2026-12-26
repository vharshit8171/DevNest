export const LIMITS = {
    name: 100,
    bio: 160,
    about: 300,
    headline: 80,
};

export function isHttpUrl(value: string): boolean {
    try {
        const url = new URL(value);
        return url.protocol === "http:" || url.protocol === "https:";
    } catch {
        return false;
    }
}

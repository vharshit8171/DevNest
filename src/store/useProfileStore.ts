import { create } from "zustand";
import type { UserProfile } from "@/types/types";

type Status = "idle" | "loading" | "ready" | "missing" | "error";

type ProfileState = {
    ownerId: string | null;
    profile: UserProfile | null;
    status: Status;
    load: (ownerId: string, force?: boolean) => Promise<void>;
    update: (changes: Partial<UserProfile>) => Promise<void>;
    remove: () => Promise<void>;
    reset: () => void;
};

const initial = {
    ownerId: null,
    profile: null,
    status: "idle" as Status,
};

export const useProfileStore = create<ProfileState>((set, get) => ({
    ...initial,

    load: async (ownerId, force = false) => {
        const state = get();

        if (!force && state.ownerId === ownerId && state.status !== "idle") {
            return;
        }

        set({
            ownerId,
            profile: null,
            status: "loading",
        });

        try {
            const response = await fetch("/api/users/me");
            const data = await response.json().catch(() => null);

            if (get().ownerId !== ownerId) return;

            if (response.status === 404) {
                set({ status: "missing" });
                return;
            }

            if (!response.ok) {
                set({ status: "error" });
                return;
            }

            set({
                profile: data.user,
                status: "ready",
            });
        } catch {
            if (get().ownerId === ownerId) {
                set({ status: "error" });
            }
        }
    },

    update: async (changes) => {
        const ownerId = get().ownerId;

        const response = await fetch("/api/users/me", {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(changes),
        });

        const data = await response.json().catch(() => null);

        if (!response.ok) {
            throw new Error(
                data?.message ?? "Could not update your profile."
            );
        }

        if (get().ownerId === ownerId) {
            set({ profile: data.user });
        }
    },

    remove: async () => {
        const response = await fetch("/api/users/me", {
            method: "DELETE",
        });

        const data = await response.json().catch(() => null);

        if (!response.ok) {
            throw new Error(
                data?.message ?? "Could not delete your profile."
            );
        }

        set({
            profile: null,
            status: "missing",
        });
    },

    reset: () => set(initial),
}));
"use client";

import { useEffect } from "react";
import { useAuth } from "@clerk/nextjs";
import { useProfileStore } from "@/store/useProfileStore";

export function useProfile() {
    const { userId } = useAuth();

    const ownerId = useProfileStore((state) => state.ownerId);
    const profile = useProfileStore((state) => state.profile);
    const status = useProfileStore((state) => state.status);
    const load = useProfileStore((state) => state.load);
    const reset = useProfileStore((state) => state.reset);

    const isCurrent = Boolean(userId) && ownerId === userId;

    useEffect(() => {
        if (userId) {
            void load(userId);
        } else if (userId === null) {
            reset();
        }
    }, [userId, load, reset]);

    return {
        profile: isCurrent ? profile : null,
        status: isCurrent ? status : "loading",
        retry: () => {
            if (userId) {
                void load(userId, true);
            }
        },
    };
}
// Instead of writing the same authentication checks, store access and loading logic in every component, you put that logic inside one reusable hook.
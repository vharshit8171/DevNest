"use client";

import { useClerk } from "@clerk/nextjs";
import { LogOut } from "lucide-react";

export default function SignOutButton() {
    const { signOut } = useClerk();

    const handleSignOut = async () => {
        await signOut({
            redirectUrl: "/sign-in",
        });
    };

    return (
        <button
            onClick={handleSignOut}
            className="flex w-full items-center gap-2"
        >
            <LogOut size={18} />
            <span>Sign Out</span>
        </button>
    );
}
import "server-only";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";


// Fetches the logged-in user's DevNest database record using their Clerk ID.
export async function getCurrentUser() {
    // Get the authenticated user's Clerk ID.
    const { userId } = await auth();

    // No authenticated user found.
    if (!userId) {
        return null;
    }

    // Check whether this Clerk user exists in our database.
    const user = await prisma.user.findUnique({
        where: {
            clerkId: userId,
        },
        select: {
            id: true,
            clerkId: true,
        },
    });

    return user;
}

// Ensures that a logged-in user has completed the initial profile creation.
export async function requireOnboardedUser() {
    const { userId } = await auth();

    // Prevent access if the user is not authenticated.
    if (!userId) {
        redirect("/sign-in");
    }

    // Find the corresponding user in our PostgreSQL database.
    const user = await prisma.user.findUnique({
        where: { clerkId: userId },
    });

    // New users must create their DevNest profile before accessing services.
    if (!user) {
        redirect("/manage-profile");
    }

    return user;
}

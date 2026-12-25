import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

// This API will fetch the currently logged-in user's own profile from Neon through Prisma. Unlike the public profile API, it can return private fields such as the user's email, contact number, and address.
export async function GET() {
    try {
        // Get the currently authenticated user's Clerk ID.
        const { userId } = await auth();

        // Stop if the user is not logged in.
        if (!userId) {
            return NextResponse.json(
                { message: "Unauthorized. Please log in." },
                { status: 401 }
            );
        }

        // Find the user's profile using their Clerk ID.
        const user = await prisma.user.findUnique({
            where: {
                clerkId: userId,
            },
            select: {
                id: true,
                name: true,
                email: true,
                imageUrl: true,
                bio: true,
                address: true,
                nationality: true,
                role: true,
                status: true,
                experience: true,
                headline: true,
                about: true,
                skills: true,
                interests: true,
                imageUrls: true,
                contactNumber: true,
                portfolioUrl: true,
                githubUrl: true,
                linkedinUrl: true,
                twitterUrl: true,
                youtubeUrl: true,
                createdAt: true,
                updatedAt: true,
            },
        });

        // Return an error if the user has not created a DevNest profile.
        if (!user) {
            return NextResponse.json(
                { message: "User profile not found." },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                message: "Your profile fetched successfully.",
                user,
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Fetch own profile error:", error);

        return NextResponse.json(
            { message: "Something went wrong while fetching your profile." },
            { status: 500 }
        );
    }
}



// Convert empty optional text fields into null so users can clear them.
const optionalText = z.preprocess(
    (value) => (value === "" ? null : value),
    z.string().trim().nullable().optional()
);

// Validate only the fields that the user wants to update.
const updateProfileSchema = z.object({
    name: z.string().trim().min(1, "Name cannot be empty").max(100).optional(),
    bio: z.string().trim().min(1, "Bio cannot be empty").max(500).optional(),
    address: z.string().trim().min(1, "Address cannot be empty").optional(),
    nationality: z.string().trim().min(1, "Nationality cannot be empty").optional(),
    role: z.string().trim().min(1, "Role cannot be empty").optional(),
    status: z.string().trim().min(1, "Status cannot be empty").optional(),
    experience: z.string().trim().min(1, "Experience cannot be empty").optional(),
    about: z.string().trim().min(1, "About cannot be empty").optional(),

    skills: z.array(z.string().trim().min(1)).optional(),
    interests: z.array(z.string().trim().min(1)).optional(),
    imageUrls: z.array(z.string().url("Enter valid image URLs")).optional(),

    contactNumber: optionalText,
    headline: optionalText,
    portfolioUrl: optionalText,
    githubUrl: optionalText,
    linkedinUrl: optionalText,
    twitterUrl: optionalText,
    youtubeUrl: optionalText,
})
    .strict()
    .refine((data) => Object.keys(data).length > 0, {
        message: "Please provide at least one field to update.",
    });

export async function PATCH(request: Request) {
    try {
        // Get the currently authenticated Clerk user.
        const { userId } = await auth();

        // Only authenticated users can update their profiles.
        if (!userId) {
            return NextResponse.json(
                { message: "Unauthorized. Please log in first." },
                { status: 401 }
            );
        }

        // Parse the incoming JSON body.
        let body: unknown;

        try {
            body = await request.json();
        } catch {
            return NextResponse.json(
                { message: "Invalid JSON request body." },
                { status: 400 }
            );
        }

        // Validate the fields provided by the frontend.
        const result = updateProfileSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json({
                message: "Invalid profile data.",
                errors: z.flattenError(result.error).fieldErrors,
            },
                { status: 400 }
            );
        }

        // Check whether this Clerk user already has a DevNest profile.
        const existingUser = await prisma.user.findUnique({
            where: {
                clerkId: userId,
            },
            select: {
                id: true,
            },
        });

        if (!existingUser) {
            return NextResponse.json({
                message: "DevNest profile not found. Please create your profile first.",
            },
                { status: 404 }
            );
        }

        // Update only the fields provided in the request.
        const updatedUser = await prisma.user.update({
            where: {
                clerkId: userId,
            },
            data: result.data,
            select: {
                id: true,
                name: true,
                email: true,
                imageUrl: true,
                bio: true,
                address: true,
                nationality: true,
                role: true,
                status: true,
                experience: true,
                headline: true,
                about: true,
                skills: true,
                interests: true,
                imageUrls: true,
                contactNumber: true,
                portfolioUrl: true,
                githubUrl: true,
                linkedinUrl: true,
                twitterUrl: true,
                youtubeUrl: true,
                createdAt: true,
                updatedAt: true,
            },
        });

        return NextResponse.json({
            message: "Your profile was updated successfully.",
            user: updatedUser,
        },
            { status: 200 }
        );
    } catch (error) {
        console.error("Update current user profile error:", error);

        return NextResponse.json(
            { message: "Something went wrong while updating your profile." },
            { status: 500 }
        );
    }
}



export async function DELETE() {
    try {
        // Get the currently authenticated Clerk user.
        const { userId } = await auth();

        // Only authenticated users can delete their profiles.
        if (!userId) {
            return NextResponse.json(
                { message: "Unauthorized. Please log in first." },
                { status: 401 }
            );
        }

        // Check whether the user has a DevNest profile.
        const existingUser = await prisma.user.findUnique({
            where: {
                clerkId: userId,
            },
            select: {
                id: true,
            },
        });

        if (!existingUser) {
            return NextResponse.json(
                { message: "DevNest profile not found." },
                { status: 404 }
            );
        }

        // Delete the user's DevNest database record.
        await prisma.user.delete({
            where: {
                clerkId: userId,
            },
        });

        return NextResponse.json({
            message: "Your DevNest profile was deleted successfully.",
        },
            { status: 200 }
        );
    } catch (error) {
        console.error("Delete current user profile error:", error);

        return NextResponse.json({
            message:
                "Something went wrong while deleting your DevNest profile. Related records may need to be handled first.",
        },
            { status: 500 }
        );
    }
}
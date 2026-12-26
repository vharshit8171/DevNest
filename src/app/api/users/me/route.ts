import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { isHttpUrl, LIMITS } from "@/lib/validation";

const userSelect = {
    id: true,
    name: true,
    email: true,
    imageUrl: true,
    bio: true,
    address: true,
    nationality: true,
    contactNumber: true,
    role: true,
    status: true,
    experience: true,
    headline: true,
    about: true,
    skills: true,
    interests: true,
    imageUrls: true,
    portfolioUrl: true,
    githubUrl: true,
    linkedinUrl: true,
    twitterUrl: true,
    youtubeUrl: true,
    createdAt: true,
    updatedAt: true,
} as const;

const optionalText = z.preprocess(
    (value) => {
        if (typeof value !== "string") return value;
        return value.trim() === "" ? null : value.trim();
    },
    z.string().nullable().optional()
);

const optionalUrl = z.preprocess(
    (value) => {
        if (typeof value !== "string") return value;
        return value.trim() === "" ? null : value.trim();
    },
    z.string().refine(isHttpUrl, "Use a valid http or https URL").nullable().optional()
);

const updateProfileSchema = z.object({
    name: z.string().trim().min(1).max(LIMITS.name).optional(),
    bio: z.string().trim().min(1).max(LIMITS.bio).optional(),
    address: z.string().trim().min(1).optional(),
    nationality: z.string().trim().min(1).optional(),

    role: z.string().trim().min(1).optional(),
    status: z.string().trim().min(1).optional(),
    experience: z.string().trim().min(1).optional(),
    about: z.string().trim().min(1).max(LIMITS.about).optional(),

    skills: z.array(z.string().trim().min(1)).max(20).optional(),
    interests: z.array(z.string().trim().min(1)).max(20).optional(),

    contactNumber: optionalText,
    headline: z.preprocess(
        (value) => {
            if (typeof value !== "string") return value;
            return value.trim() === "" ? null : value.trim();
        },
        z.string().max(LIMITS.headline).nullable().optional()
    ),

    portfolioUrl: optionalUrl,
    githubUrl: optionalUrl,
    linkedinUrl: optionalUrl,
    twitterUrl: optionalUrl,
    youtubeUrl: optionalUrl,
})
    .strict()
    .refine((data) => Object.keys(data).length > 0, {
        message: "Please provide at least one field to update.",
    });


export async function GET() {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json(
                { message: "Unauthorized. Please log in." },
                { status: 401 }
            );
        }

        const user = await prisma.user.findUnique({
            where: { clerkId: userId },
            select: userSelect,
        });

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


export async function PATCH(request: Request) {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json(
                { message: "Unauthorized. Please log in first." },
                { status: 401 }
            );
        }

        let body: unknown;

        try {
            body = await request.json();
        } catch {
            return NextResponse.json(
                { message: "Invalid JSON request body." },
                { status: 400 }
            );
        }

        const result = updateProfileSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json(
                {
                    message: "Invalid profile data.",
                    errors: z.flattenError(result.error).fieldErrors,
                },
                { status: 400 }
            );
        }

        const existingUser = await prisma.user.findUnique({
            where: { clerkId: userId },
            select: { id: true },
        });

        if (!existingUser) {
            return NextResponse.json(
                {
                    message: "DevNest profile not found. Please create your profile first.",
                },
                { status: 404 }
            );
        }

        const updatedUser = await prisma.user.update({
            where: { clerkId: userId },
            data: result.data,
            select: userSelect,
        });

        return NextResponse.json(
            {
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
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json(
                { message: "Unauthorized. Please log in first." },
                { status: 401 }
            );
        }

        const existingUser = await prisma.user.findUnique({
            where: { clerkId: userId },
            select: { id: true },
        });

        if (!existingUser) {
            return NextResponse.json(
                { message: "DevNest profile not found." },
                { status: 404 }
            );
        }

        await prisma.user.delete({
            where: { clerkId: userId },
        });

        return NextResponse.json(
            { message: "Your DevNest profile was deleted successfully." },
            { status: 200 }
        );
    } catch (error) {
        console.error("Delete current user profile error:", error);

        return NextResponse.json(
            {
                message:
                    "Could not delete your profile. Related records may need to be handled first.",
            },
            { status: 500 }
        );
    }
}
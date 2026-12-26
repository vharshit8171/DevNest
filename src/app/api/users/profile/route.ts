import { z } from "zod";
import { NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { isHttpUrl, LIMITS } from "@/lib/validation";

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

const profileSchema = z.object({
    name: z.string().trim().min(1).max(LIMITS.name),
    bio: z.string().trim().min(1).max(LIMITS.bio),
    address: z.string().trim().min(1),
    nationality: z.string().trim().min(1),

    role: z.string().trim().min(1),
    status: z.string().trim().min(1),
    experience: z.string().trim().min(1),
    about: z.string().trim().min(1).max(LIMITS.about),

    skills: z.array(z.string().trim().min(1)).min(1).max(20),
    interests: z.array(z.string().trim().min(1)).max(20).optional().default([]),
    imageUrls: z.array(z.string().trim().refine(isHttpUrl, "Use a valid image URL")).max(20).optional().default([]),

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
});


export async function POST(request: Request) {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json(
                { message: "Unauthorized. Please sign in." },
                { status: 401 }
            );
        }

        const clerkUser = await currentUser();

        if (!clerkUser) {
            return NextResponse.json(
                { message: "Unable to fetch your Clerk account." },
                { status: 401 }
            );
        }

        const email = clerkUser.primaryEmailAddress?.emailAddress;

        if (!email) {
            return NextResponse.json(
                { message: "Your Clerk account does not have a primary email." },
                { status: 400 }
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

        const result = profileSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json(
                {
                    message: "Invalid profile information.",
                    errors: z.flattenError(result.error).fieldErrors,
                },
                { status: 400 }
            );
        }

        const existingUser = await prisma.user.findUnique({
            where: { clerkId: userId },
            select: { id: true },
        });

        if (existingUser) {
            return NextResponse.json(
                {
                    code: "PROFILE_EXISTS",
                    message: "Your profile has already been created.",
                },
                { status: 409 }
            );
        }

        const newUser = await prisma.user.create({
            data: {
                clerkId: userId,
                email,
                imageUrl: clerkUser.imageUrl,
                ...result.data,
            },
            select: {
                id: true,
                clerkId: true,
                name: true,
                email: true,
            },
        });

        return NextResponse.json(
            {
                message: "Profile created successfully.",
                user: newUser,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Profile creation error:", error);

        if (
            typeof error === "object" &&
            error !== null &&
            "code" in error &&
            error.code === "P2002"
        ) {
            const { userId } = await auth();

            const ownProfile = userId
                ? await prisma.user.findUnique({
                    where: { clerkId: userId },
                    select: { id: true },
                })
                : null;

            return NextResponse.json(
                ownProfile
                    ? {
                        code: "PROFILE_EXISTS",
                        message: "Your profile has already been created.",
                    }
                    : {
                        code: "EMAIL_CONFLICT",
                        message: "An account with this email already exists.",
                    },
                { status: 409 }
            );
        }

        return NextResponse.json(
            {
                message: "Something went wrong while creating your profile.",
            },
            { status: 500 }
        );
    }
}
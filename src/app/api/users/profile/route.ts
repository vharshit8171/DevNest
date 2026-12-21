import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";

// Convert empty optional form values into null.
const optionalText = z.preprocess(
    (value) => value === "" ? null : value,
    z.string().trim().nullable().optional()
);

// Validate the profile information received from the frontend.
const profileSchema = z.object({
    // Required fields
    name: z.string().trim().min(1, "Name is required").max(100),
    bio: z.string().trim().min(1, "Bio is required").max(500),
    address: z.string().trim().min(1, "Address is required"),
    nationality: z.string().trim().min(1, "Nationality is required"),

    role: z.string().trim().min(1, "Role is required"),
    status: z.string().trim().min(1, "Status is required"),
    experience: z.string().trim().min(1, "Experience is required"),
    about: z.string().trim().min(1, "About is required"),

    skills: z.array(z.string().trim().min(1)).min(1, "Add at least one skill"),

    // Optional fields
    contactNumber: optionalText,
    headline: optionalText,

    interests: z.array(z.string().trim().min(1)).optional().default([]),
    imageUrls: z.array(z.url()).optional().default([]),

    portfolioUrl: optionalText,
    githubUrl: optionalText,
    linkedinUrl: optionalText,
    twitterUrl: optionalText,
    youtubeUrl: optionalText,
});


export async function POST(request: Request) {
    try {
        // 1. Authenticate the request through Clerk.
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json(
                { message: "Unauthorized. Please sign in." },
                { status: 401 }
            );
        }

        // 2. Fetch the authenticated Clerk user's information.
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

        // 3. Read and validate the submitted profile data.
        const body = await request.json();

        const result = profileSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json({
                    message: "Invalid profile information.",
                    errors: z.flattenError(result.error).fieldErrors,
                },
                { status: 400 }
            );
        }

        // 4. Check whether this user already exists.
        const existingUser = await prisma.user.findUnique({
            where: {
                clerkId: userId,
            },
            select: {
                id: true,
            },
        });

        if (existingUser) {
            return NextResponse.json(
                { message: "Your profile has already been created." },
                { status: 409 }
            );
        }

        // 5. Create the user in the database.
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

        // 6. Return the successful response.
        return NextResponse.json(
            {
                message: "Profile created successfully.",
                user: newUser,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Profile creation error:", error);

        // Handle duplicate unique fields, such as email.
        if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") {
            return NextResponse.json(
                { message: "An account with this email already exists." },
                { status: 409 }
            );
        }

        return NextResponse.json(
            { message: "Something went wrong while creating your profile." },
            { status: 500 }
        );
    }
}


import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type RouteContext = {
    params: Promise<{
        userId: string;
    }>;
};

export async function GET(_request: Request,{ params }: RouteContext) {
    try {
        // 1. Get the user ID from the route parameters.
        const { userId } = await params;

        // 2. Fetch the user profile from the database.
        const user = await prisma.user.findUnique({
            where: {
                id: userId,
            },
            select: {
                id: true,
                name: true,
                imageUrl: true,

                bio: true,
                nationality: true,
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
            },
        });

        // 3. Check whether the user exists.
        if (!user) {
            return NextResponse.json(
                { message: "User profile not found." },
                { status: 404 }
            );
        }

        // 4. Return the profile information.
        return NextResponse.json({
                message: "User profile fetched successfully.",
                user,
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("Fetch user profile error:", error);

        return NextResponse.json(
            { message: "Something went wrong while fetching the user profile." },
            { status: 500 }
        );
    }
}

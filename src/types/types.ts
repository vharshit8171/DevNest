// --------------- Home Types -----------------

import type { Globe2, LucideIcon } from "lucide-react";

export interface Feature {
    icon: LucideIcon;
    title: string;
    description: string;
}

export interface Stat {
    icon: LucideIcon;
    value: string;
    label: string;
    iconClassName: string;
}

export type PostTag = "Question" | "Project" | "Discussion";

export interface CommunityPost {
    id: number;
    name: string;
    time: string;
    initials: string;
    avatarClassName: string;
    tag: PostTag;
    title: string;
    description: string;
    comments: string;
    likes: string;
    views: string;
}

export interface FooterColumn {
    heading: string;
    links: string[];
}


// ------------- PROFILE TYPES ----------------


export type UserProfile = {
    id: string;
    name: string;
    email: string;
    imageUrl: string | null;
    bio: string;
    address: string;
    nationality: string;
    contactNumber: string | null;
    role: string;
    status: string;
    experience: string;
    headline: string | null;
    about: string;
    skills: string[];
    interests: string[];
    imageUrls: string[];
    portfolioUrl: string | null;
    githubUrl: string | null;
    linkedinUrl: string | null;
    twitterUrl: string | null;
    youtubeUrl: string | null;
    createdAt: string;
    updatedAt: string;
};

export interface ProfileStats {
    value: string;
    label: string;
}

export type ProfileTab =
    | "about"
    | "posts"
    | "projects"
    | "connections";

export interface ProfileTabItem {
    label: string;
    value: ProfileTab;
}

export interface ProfileLinkItem {
    label: string;
    icon: typeof Globe2;
}

export interface ProfilePhoto {
    src: string;
    alt: string;
}

export type PostsTag =
    | "Development"
    | "Open Source"
    | "Discussion";

export interface Post {
    id: number;
    author: string;
    role: string;
    avatar: string;
    time: string;
    visibility: string;
    tag: PostsTag;
    title: string;
    body: string;
    likes: number;
    comments: number;
    reposts: number;
}

export type Project = {
    id: string;
    title: string;
    description: string;
    image: string;
    technologies: string[];
    githubUrl?: string;
    liveUrl?: string;
    status?: string;
};


// ------------- Feed Types ---------------

export type FeedTab = "For You" | "Following" | "Trending";

export type CodeContent = {
    language: string;
    lines: string[];
};

export type ImageContent = {
    url: string;
    alt?: string;
    width?: number;
    height?: number;
};

export type VideoContent = {
    url: string;
    poster?: string;
};

export type Feed = {
    id: string;

    author: {
        name: string;
        username: string;
        avatar: string;
        online?: boolean;
    };

    createdAt: string;

    content?: string;

    tags: string[];

    code?: CodeContent;

    image?: ImageContent;

    video?: VideoContent;

    likes: number;
    comments: number;
    shares: number;

    bookmarked?: boolean;
};



export const EXPLORE_TABS = [
    "For you",
    "Topics",
    "People",
    "Communities",
    "Projects",
] as const;

export type ExploreTab = (typeof EXPLORE_TABS)[number];

export type IconName =
    | "search"
    | "sliders"
    | "arrow"
    | "sparkles"
    | "users"
    | "code"
    | "layers"
    | "plus"
    | "chevron"
    | "check"
    | "globe";

export interface ExploreTopic {
    id: string;
    name: string;
    tag: string;
    detail: string;
    activity: string;
    icon: string;
    tint: string;
}

export interface ExplorePerson {
    id: string;
    name: string;
    handle: string;
    role: string;
    initials: string;
    tint: string;
}

export interface ExploreCommunity {
    id: string;
    name: string;
    detail: string;
    members: string;
    initials: string;
    tint: string;
    topics: string;
}

export interface ExploreProject {
    id: string;
    name: string;
    detail: string;
    meta: string;
    initials: string;
    tint: string;
}

export const TRENDING_TAGS = [
    "#buildinpublic",
    "#webdev",
    "#opensource",
    "#uidesign",
    "#javascript",
    "#career",
] as const;

export type TrendingTag = (typeof TRENDING_TAGS)[number];
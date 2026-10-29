"use client";

import {
    Search,
    SearchIcon,
    Sparkles,
    X,
} from "lucide-react";
import { EXPLORE_TABS, type ExploreTab } from "@/types/types";

type ExploreNavigationProps = {
    query: string;
    onQueryChange: (value: string) => void;
    activeTab: ExploreTab;
    onTabChange: (tab: ExploreTab) => void;
};

export default function ExploreNavigation({
    query,
    onQueryChange,
    activeTab,
    onTabChange,
}: ExploreNavigationProps) {
    return (
        <header className="mb-6">
            <div className="relative mb-4 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="min-w-0">
                    <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                        Explore
                    </h1>

                    <p className="mt-1.5 max-w-md text-sm font-semibold leading-5 text-muted-foreground">
                        Discover topics, meet developers, find communities, and explore
                        projects across DevNest.
                    </p>
                </div>

                <div className="flex w-full shrink-0 flex-col gap-1.5 sm:flex-row md:w-auto md:pt-1">
                    <div className="group relative w-full sm:w-72 lg:w-114">
                        <Search
                            aria-hidden="true"
                            className="absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-(--accent-from)"
                            strokeWidth={2.1}
                        />

                        <input
                            type="search"
                            value={query}
                            onChange={(event) => onQueryChange(event.target.value)}
                            placeholder="Search Explore..."
                            aria-label="Search topics, people, communities, and projects"
                            className="h-10 w-full rounded-full border border-border/70 bg-card px-11 pr-10 text-sm text-foreground shadow-sm outline-none transition-all duration-200 placeholder:text-muted-foreground/65 hover:border-border focus:border-(--accent-from)/40 focus:ring-4 focus:ring-(--accent-from)/8"
                        />

                        {query && (
                            <button
                                type="button"
                                onClick={() => onQueryChange("")}
                                aria-label="Clear search"
                                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                            >
                                <X className="size-4" aria-hidden="true" />
                            </button>
                        )}
                    </div>

                    <button
                        type="button"
                        className="gradient-accent inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full px-4.5 text-sm font-semibold text-white shadow-[0_6px_20px_color-mix(in_srgb,var(--accent-from)_22%,transparent)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_8px_24px_color-mix(in_srgb,var(--accent-from)_28%,transparent)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                        <SearchIcon className="size-4" strokeWidth={2.2} />
                        Search
                    </button>
                </div>
            </div>

            <nav
                aria-label="Explore categories"
                className="flex gap-2 overflow-x-auto pb-1"
            >
                {EXPLORE_TABS.map((tab) => {
                    const isActive = activeTab === tab;

                    return (
                        <button
                            key={tab}
                            type="button"
                            aria-current={isActive ? "page" : undefined}
                            onClick={() => onTabChange(tab)}
                            className={`relative shrink-0 cursor-pointer overflow-hidden rounded-md border px-5 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${isActive
                                ? "border-transparent text-white shadow-md"
                                : "border-border bg-card text-muted-foreground hover:border-primary/25 hover:text-foreground"
                                }`}
                        >
                            {isActive && (
                                <span
                                    aria-hidden="true"
                                    className="gradient-accent-diagonal absolute inset-0 rounded-md"
                                />
                            )}

                            <span className="relative z-10 inline-flex items-center gap-1.5">
                                {tab === "For you" && (
                                    <Sparkles className="size-3.5" aria-hidden="true" />
                                )}
                                {tab}
                            </span>
                        </button>
                    );
                })}
            </nav>
        </header>
    );
}
"use client";

import { useState } from "react";
import { ArrowUpRight, Hash, TrendingUp, ChevronDown, ChevronUp } from "lucide-react";
import SuggestedUsers from "@/components/feed/home/SuggestedUsers";

type ExploreSidebarProps = {
    onSelectTag: (tag: string) => void;
};

const trendingTags = [
    { tag: "#buildinpublic", posts: "2.4k posts" },
    { tag: "#webdev", posts: "1.8k posts" },
    { tag: "#opensource", posts: "986 posts" },
    { tag: "#uidesign", posts: "824 posts" },
    { tag: "#javascript", posts: "742 posts" },
    { tag: "#career", posts: "618 posts" },
] as const;

export default function ExploreSidebar({
    onSelectTag,
}: ExploreSidebarProps) {
    const [showAllTags, setShowAllTags] = useState(false);

    const visibleTags = showAllTags
        ? trendingTags
        : trendingTags.slice(0, 4);

    return (
        <aside className="space-y-5">
            <SuggestedUsers title="Suggested Users" />

            {/* <section className="overflow-hidden rounded-2xl border border-border bg-card">
                <div className="flex items-center justify-between border-b border-border px-5 py-4">
                    <div className="flex items-center gap-2.5">
                        <div className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <TrendingUp
                                className="size-4"
                                aria-hidden="true"
                            />
                        </div>

                        <div>
                            <h2 className="text-sm font-semibold text-foreground">
                                Trending topics
                            </h2>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                                Popular in the community
                            </p>
                        </div>
                    </div>

                    <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                        LIVE
                    </span>
                </div>

                <div className="divide-y divide-border/70">
                    {visibleTags.map((item, index) => (
                        <button
                            key={item.tag}
                            type="button"
                            onClick={() => onSelectTag(item.tag)}
                            className="group flex w-full items-center gap-3 px-5 py-3.5 text-left transition-colors hover:bg-muted/60"
                        >
                            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-sm font-semibold text-primary transition-colors group-hover:border-primary/30 group-hover:bg-primary/10">
                                #
                            </span>

                            <span className="min-w-0 flex-1">
                                <span className="block truncate text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                                    {item.tag.slice(1)}
                                </span>

                                <span className="mt-1 block text-xs text-muted-foreground">
                                    {item.posts}
                                </span>
                            </span>

                            <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
                                <span className="text-[10px] text-emerald-500">
                                    ↗
                                </span>
                                {index + 1}
                            </span>

                            <ArrowUpRight
                                className="size-4 shrink-0 text-muted-foreground/50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                                aria-hidden="true"
                            />
                        </button>
                    ))}
                </div>

                <div className="border-t border-border px-5 py-3">
                    <button
                        type="button"
                        onClick={() => setShowAllTags((current) => !current)}
                        className="flex w-full items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/5"
                    >
                        {showAllTags ? "Show less" : "Explore all topics"}

                        {showAllTags ? (
                            <ChevronUp className="size-4" aria-hidden="true" />
                        ) : (
                            <ChevronDown className="size-4" aria-hidden="true" />
                        )}
                    </button>
                </div>
            </section> */}
        </aside>
    );
}
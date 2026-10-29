"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { ExploreCommunity } from "@/types/types";

type CommunitySectionProps = {
  communities: ExploreCommunity[];
  joined: string[];
  onToggleJoin: (name: string) => void;
  onSeeAll: () => void;
};

const AVATARS = [
  "/images/avatars/avatar-1.jpg",
  "/images/avatars/avatar-2.jpg",
  "/images/avatars/avatar-3.jpg",
];

export default function CommunitySection({
  communities,
  joined,
  onToggleJoin,
  onSeeAll,
}: CommunitySectionProps) {
  return (
    <section aria-labelledby="communities-heading"
      className="rounded-md border border-violet-100/60 bg-[#FDFCFF] p-4 sm:p-5 dark:border-violet-500/10 dark:bg-violet-500/2"
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <h2
            id="communities-heading"
            className="text-lg font-semibold tracking-tight text-foreground sm:text-xl"
          >
            Communities to explore
          </h2>

          <p className="mt-1 text-sm font-semibold text-muted-foreground">
            Find your people, share ideas, and build together.
          </p>
        </div>

        <button
          type="button"
          onClick={onSeeAll}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-sm px-2.5 py-2 text-sm font-medium text-primary transition hover:bg-primary/5"
        >
          See all
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </div>

      {communities.length > 0 ? (
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
          {communities.map((community) => {
            const isJoined = joined.includes(community.name);

            return (

              <article
                key={community.name}
                className="flex min-w-0 flex-col rounded-xl border border-border/70 bg-white p-4 shadow-sm transition duration-200 hover:border-primary/30 cursor-pointer hover:shadow-md hover:shadow-primary/5 dark:bg-card sm:px-5 sm:py-3"
              >
                <div className="flex items-center gap-3">
                  <div className={`grid size-12 shrink-0 place-items-center rounded-xl bg-linear-to-br ${community.tint} text-base font-bold text-white shadow-sm`}>
                    {community.initials}
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-foreground">
                      {community.name}
                    </h3>

                    <p className="text-xs font-medium text-muted-foreground">
                      {community.members} members
                    </p>
                  </div>
                </div>

                <p className="mt-3 line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-muted-foreground">
                  {community.detail}
                </p>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center">
                    <div className="flex shrink-0 items-center -space-x-3">
                      {AVATARS.map((avatar, index) => (
                        <div
                          key={avatar}
                          className="relative size-8 overflow-hidden rounded-full border-2 border-white dark:border-card"
                        >
                          <Image
                            src={avatar}
                            alt={`Community member ${index + 1}`}
                            fill
                            sizes="32px"
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-foreground">
                        +{community.members}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-pressed={isJoined}
                    onClick={() => onToggleJoin(community.name)}
                    className={`inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:px-4 sm:text-sm ${isJoined
                      ? "border border-border bg-muted text-foreground hover:bg-muted/70"
                      : "bg-linear-to-r from-blue-600 to-violet-600 text-white shadow-sm hover:opacity-90"
                      }`}
                  >
                    {isJoined ? (
                      <>
                        Joined
                      </>
                    ) : (
                      <>
                        Join
                      </>
                    )}
                  </button>
                </div>
              </article>

            );
          })}
        </div>
      ) : (
        <p className="rounded-xl border border-dashed border-border bg-background/70 px-4 py-6 text-center text-sm text-muted-foreground">
          No communities found.
        </p>
      )}
    </section>
  );
}
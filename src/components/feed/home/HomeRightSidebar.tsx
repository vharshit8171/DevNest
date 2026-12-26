"use client";

import Image from "next/image";
import { useProfile } from "@/hooks/useProfile";
import SuggestedUsers from "@/components/feed/home/SuggestedUsers";

export default function HomeRightSidebar() {
  const { profile } = useProfile();

  return (
    <div className="sticky top-24 space-y-2.5">
      <section className="rounded-md border border-border bg-card p-3 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="relative shrink-0">
            <div className="size-16 overflow-hidden rounded-full border-2 border-primary/20 bg-muted">
              <Image
                src={profile?.imageUrl ?? "/images/avatars/avatar-4.jpg"}
                alt={profile?.name ?? "Your avatar"}
                width={64}
                height={64}
                className="size-full object-cover"
              />
            </div>

            <span className="absolute bottom-1 right-0.5 size-3.5 rounded-full border-2 border-card bg-emerald-500" />
          </div>

          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold text-foreground">
              {profile?.name ?? "Your profile"}
            </h2>

            <p className="truncate text-sm text-muted-foreground">
              {profile?.role}
            </p>
          </div>
        </div>

        <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
          {profile?.bio}
        </p>

        <div className="mt-4 flex flex-wrap gap-1">
          {profile?.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-accent-secondary"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      <SuggestedUsers title="Suggested for you" />
    </div>
  );
}
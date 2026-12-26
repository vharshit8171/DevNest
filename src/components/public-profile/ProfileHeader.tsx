import Image from "next/image";
import type { UserProfile } from "@/types/types";
import { EditProfile } from "@/components/public-profile/EditProfile";
import { BriefcaseBusiness, Check, MapPin, MessageCircle, UserRoundPlus, } from "lucide-react";

type ProfileHeaderProps = {
  profile: UserProfile;
  isFollowing: boolean;
  onMessage: () => void;
  onToggleFollow: () => void;
};

export function ProfileHeader({ profile, isFollowing, onMessage, onToggleFollow, }: ProfileHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <Image
        src="https://i.pinimg.com/736x/70/6d/bf/706dbf41fcb54c4d0cf81811b9da1e1b.jpg"
        alt=""
        fill
        priority
        className="object-cover"
      />

      <div className="relative flex flex-col gap-5 px-5 py-7 sm:flex-row sm:items-center sm:px-9 lg:px-12">
        <div className="mx-auto shrink-0 sm:mx-0">
          <div className="size-32 overflow-hidden rounded-full border-4 border-card bg-muted shadow-sm sm:size-36 lg:size-40">
            <Image
              src={profile.imageUrl ?? "/images/avatars/avatar-4.jpg"}
              alt={profile.name}
              width={170}
              height={170}
              priority
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="min-w-0 flex-1 text-center sm:text-left">
          <h1 className="truncate text-3xl font-bold tracking-tight text-foreground">
            {profile.name}
          </h1>

          {profile.headline && (
            <p className="mt-1 text-base font-medium text-foreground">
              {profile.headline}
            </p>
          )}

          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm font-semibold text-foreground sm:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <BriefcaseBusiness className="size-4" />
              {profile.role}
            </span>

            <span className="hidden text-border sm:inline">•</span>

            <span className="inline-flex items-center gap-1">
              <MapPin className="size-4" />
              {profile.address}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-center gap-2.5 sm:justify-end">
          <button
            type="button"
            onClick={onToggleFollow}
            className="inline-flex min-w-32 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90 cursor-pointer"
          >
            {isFollowing ? (
              <Check className="size-4" />
            ) : (
              <UserRoundPlus className="size-4" />
            )}
            {isFollowing ? "Following" : "Follow"}
          </button>

          <button
            type="button"
            onClick={onMessage}
            className="inline-flex min-w-32 items-center justify-center gap-2 rounded-lg border border-border bg-card/90 px-5 py-2.5 text-sm font-semibold text-foreground transition hover:bg-muted cursor-pointer"
          >
            <MessageCircle className="size-4" />
            Message
          </button>

          <EditProfile profile={profile} />
        </div>
      </div>
    </section>
  );
}

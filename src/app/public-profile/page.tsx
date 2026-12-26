"use client";

import Loader from "@/components/Loader";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Profilestats } from "@/data/constants";
import { useProfile } from "@/hooks/useProfile";
import { Navbar } from "@/components/home/Navbar";
import type { ProfileTab, ProfilePhoto } from "@/types/types";
import { PhotoModal } from "@/components/public-profile/PhotoModal";
import { ProfileTabs } from "@/components/public-profile/ProfileTabs";
import { PostSection } from "@/components/public-profile/PostSection";
import { MessageModal } from "@/components/public-profile/MessageModal";
import { AboutSection } from "@/components/public-profile/AboutSection";
import { ProfileHeader } from "@/components/public-profile/ProfileHeader";
import { ProjectsSection } from "@/components/public-profile/ProjectSection";

export default function PublicProfilePage() {
  const [isFollowing, setIsFollowing] = useState(false);
  const [activeTab, setActiveTab] = useState<ProfileTab>("about");
  const [messageOpen, setMessageOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<ProfilePhoto | null>(null);

  const router = useRouter();
  const { profile, status, retry } = useProfile();

  useEffect(() => {
    if (status === "missing") {
      router.replace("/manage-profile");
    }
  }, [status, router]);

  if (status === "error") {
    return (
      <div className="grid min-h-screen place-content-center gap-3 text-center">
        <p>Could not load your profile.</p>
        <button
          type="button"
          onClick={retry}
          className="text-primary underline"
        >
          Try again
        </button>
      </div>
    );
  }

  if (!profile) {
    return <Loader fullScreen />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar showAvatar />

      <main className="mx-auto max-w-7xl px-3 pb-5 pt-1.5 sm:px-5 lg:px-2">
        <div className="mt-7 overflow-hidden rounded-md border border-border bg-card shadow-sm sm:mt-3">
          <ProfileHeader
            profile={profile}
            isFollowing={isFollowing}
            onMessage={() => setMessageOpen(true)}
            onToggleFollow={() => setIsFollowing((current) => !current)}
          />

          <section className="mx-auto grid w-[60vw] grid-cols-2 sm:grid-cols-4">
            {Profilestats.map((stat, index) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center justify-center px-1 py-4 sm:py-3 ${index !== 0 ? "border-l border-border" : ""
                  }`}
              >
                <span className="text-2xl font-bold tracking-tight text-foreground">
                  {stat.value}
                </span>

                <span className="text-xs font-medium text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            ))}
          </section>

          <ProfileTabs activeTab={activeTab} onChange={setActiveTab} />

          {activeTab === "about" && (
            <AboutSection
              profile={profile}
              onSelectPhoto={setSelectedPhoto}
            />
          )}

          {activeTab === "posts" && <PostSection />}

          {activeTab === "projects" && <ProjectsSection />}
        </div>
      </main>

      {messageOpen && (
        <MessageModal onClose={() => setMessageOpen(false)} />
      )}

      {selectedPhoto && (
        <PhotoModal
          photo={selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
        />
      )}
    </div>
  );
}
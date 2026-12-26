"use client";

import Link from "next/link";
import Image from "next/image";
import { Globe, ExternalLink } from "lucide-react";
import type { ProfilePhoto, UserProfile } from "@/types/types";
import { SiGithub, SiLinkerd, SiX, SiYoutube, } from "@icons-pack/react-simple-icons";

type AboutSectionProps = {
  profile: UserProfile;
  onSelectPhoto: (photo: ProfilePhoto) => void;
};

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-border/70 bg-gray-100 px-4 py-1.5 text-sm font-semibold text-foreground shadow-sm dark:bg-[#1a1a23]">
      {children}
    </span>
  );
}

export function AboutSection({ profile, onSelectPhoto, }: AboutSectionProps) {
  const links = [
    { label: "Portfolio", url: profile.portfolioUrl },
    { label: "GitHub", url: profile.githubUrl },
    { label: "LinkedIn", url: profile.linkedinUrl },
    { label: "Twitter / X", url: profile.twitterUrl },
    { label: "YouTube", url: profile.youtubeUrl },
  ].filter((link) => link.url);

  const photos = profile.imageUrls ?? [];

  return (
    <section className="mx-4 mt-2 space-y-5 rounded-md sm:mx-6 lg:mx-18">
      <div className="rounded-md border border-border bg-card p-4 shadow-sm sm:p-5">
        <h2 className="text-xl font-bold tracking-tight">About</h2>
        <p className="mt-2 text-sm font-medium leading-6 text-muted-foreground">
          {profile.about}
        </p>

        <div className="mt-5">
          <h2 className="text-xl font-bold tracking-tight">Skills</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <Pill key={skill}>{skill}</Pill>
            ))}
          </div>
        </div>

        {profile.interests.length > 0 && (
          <div className="mt-5">
            <h2 className="text-xl font-bold tracking-tight">Interests</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {profile.interests.map((interest) => (
                <Pill key={interest}>{interest}</Pill>
              ))}
            </div>
          </div>
        )}

        {links.length > 0 && (
          <div className="mt-6 border-t border-border pt-5">
            <h2 className="text-lg font-bold tracking-tight">Social Links</h2>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {links.map((link) => {
                const icons = {
                  Portfolio: Globe,
                  GitHub: SiGithub,
                  LinkedIn: SiLinkerd,
                  "Twitter / X": SiX,
                  YouTube: SiYoutube,
                };

                const Icon = icons[link.label as keyof typeof icons];

                return (
                  <Link
                    key={link.label}
                    href={link.url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-lg border border-border bg-muted/30 px-4 py-3 transition hover:border-primary/40 hover:bg-muted/70"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="size-5 text-muted-foreground transition group-hover:text-primary" />
                      <span className="text-sm font-semibold">{link.label}</span>
                    </span>

                    <ExternalLink className="size-4 text-muted-foreground transition group-hover:text-primary" />
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {photos.length > 0 && (
        <div className="rounded-md border border-border bg-card p-4 shadow-sm sm:p-5 mb-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight">Photos</h2>
            <span className="text-xs font-medium text-muted-foreground">
              {photos.length} {photos.length === 1 ? "photo" : "photos"}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {photos.map((src, index) => (
              <button
                key={`${src}-${index}`}
                type="button"
                onClick={() =>
                  onSelectPhoto({
                    src,
                    alt: `Profile image ${index + 1}`,
                  })
                }
                aria-label={`View profile photo ${index + 1}`}
                className="group relative aspect-4/3 overflow-hidden rounded-lg bg-muted"
              >
                <Image
                  src={src}
                  alt={`Profile image ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition duration-300 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/10" />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
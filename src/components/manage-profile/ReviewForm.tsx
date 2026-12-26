
"use client";

import {
  User,
  Target,
  Link2,
  Sparkles,
  ArrowLeft,
  Code2,
  Globe,
  Briefcase,
  AtSign,
  Video,
} from "lucide-react";
import Button from "../ui/Button";

interface ReviewFormProps {
  draft: {
    name: string;
    bio: string;
    address: string;
    nationality: string;
    contactNumber: string;
    role: string;
    status: string;
    experience: string;
    headline: string;
    about: string;
    skills: string[];
    interests: string[];
    portfolioUrl: string;
    githubUrl: string;
    linkedinUrl: string;
    twitterUrl: string;
    youtubeUrl: string;
  };
  onBack: () => void;
  onSubmit: () => void;
  submitting: boolean;
  error: string;
}

export default function ReviewForm({
  draft,
  onBack,
  onSubmit,
  submitting,
  error,
}: ReviewFormProps) {
  const links = [
    {
      icon: <Globe size={14} />,
      label: "Portfolio",
      url: draft.portfolioUrl,
    },
    {
      icon: <Code2 size={14} />,
      label: "GitHub",
      url: draft.githubUrl,
    },
    {
      icon: <Briefcase size={14} />,
      label: "LinkedIn",
      url: draft.linkedinUrl,
    },
    {
      icon: <AtSign size={14} />,
      label: "Twitter / X",
      url: draft.twitterUrl,
    },
    {
      icon: <Video size={14} />,
      label: "YouTube",
      url: draft.youtubeUrl,
    },
  ].filter((link) => link.url.trim());

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 items-start gap-3 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-4 rounded-md border border-border bg-gray-50 p-4 dark:bg-card">
            <div className="flex items-center gap-2">
              <div className="gradient-accent flex h-9 w-9 items-center justify-center rounded-sm">
                <User size={18} className="text-white" />
              </div>

              <h3 className="text-[14px] font-semibold text-foreground">
                Basic Information
              </h3>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-300 dark:bg-gray-700">
                <User size={16} className="text-muted-foreground" />
              </div>

              <div className="flex min-w-0 flex-col">
                <span className="text-[13px] font-medium text-foreground">
                  {draft.name}
                </span>

                <p className="mt-2 text-[12px] leading-5 text-muted-foreground">
                  {draft.bio}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 text-[12px]">
              <p>
                <span className="text-muted-foreground">Location: </span>
                <span className="text-foreground">{draft.address}</span>
              </p>

              <p>
                <span className="text-muted-foreground">Nationality: </span>
                <span className="text-foreground">{draft.nationality}</span>
              </p>

              {draft.contactNumber && (
                <p>
                  <span className="text-muted-foreground">Contact: </span>
                  <span className="text-foreground">
                    {draft.contactNumber}
                  </span>
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-md border border-border bg-gray-50 p-4 dark:bg-card">
            <div className="flex items-center gap-2">
              <div className="gradient-accent flex h-9 w-9 items-center justify-center rounded-sm">
                <Code2 size={18} className="text-white" />
              </div>

              <h3 className="text-[14px] font-semibold text-foreground">
                Skills & Interests
              </h3>
            </div>

            <div>
              <span className="text-[12px] text-muted-foreground">
                Skills
              </span>

              <div className="mt-2 flex flex-wrap gap-1.5">
                {draft.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-gray-200 px-2.5 py-1 text-[11px] font-medium text-foreground dark:bg-gray-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[12px] text-muted-foreground">
                Interests
              </span>

              <div className="mt-2 flex flex-wrap gap-1.5">
                {draft.interests.length > 0 ? (
                  draft.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-lg bg-gray-200 px-2.5 py-1 text-[11px] font-medium text-foreground dark:bg-gray-700"
                    >
                      {interest}
                    </span>
                  ))
                ) : (
                  <span className="text-[11px] text-muted-foreground">
                    No interests added
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-md border border-border bg-gray-50 p-4 dark:bg-card">
            <div className="flex items-center gap-2">
              <div className="gradient-accent flex h-9 w-9 items-center justify-center rounded-sm">
                <Link2 size={18} className="text-white" />
              </div>

              <h3 className="text-[14px] font-semibold text-foreground">
                Links
              </h3>
            </div>

            {links.length > 0 ? (
              <div className="flex flex-col gap-3">
                {links.map((link) => (
                  <div
                    key={link.label}
                    className="grid grid-cols-[90px_minmax(0,1fr)] items-center gap-2 text-[11px]"
                  >
                    <div className="flex items-center gap-2 text-muted-foreground">
                      {link.icon}
                      {link.label}
                    </div>

                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="truncate text-blue-500 hover:underline"
                    >
                      {link.url}
                    </a>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[12px] text-muted-foreground">
                No links added
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-4 rounded-md border border-border bg-gray-50 p-4 dark:bg-card">
            <div className="flex items-center gap-2">
              <div className="gradient-accent flex h-9 w-9 items-center justify-center rounded-sm">
                <Target size={18} className="text-white" />
              </div>

              <h3 className="text-[14px] font-semibold text-foreground">
                About You
              </h3>
            </div>

            <div className="flex flex-col gap-3 text-[12px]">
              <p>
                <span className="text-muted-foreground">Role: </span>
                <span className="text-foreground">{draft.role}</span>
              </p>

              <p>
                <span className="text-muted-foreground">Status: </span>
                <span className="text-foreground">{draft.status}</span>
              </p>

              <p>
                <span className="text-muted-foreground">Experience: </span>
                <span className="text-foreground">{draft.experience}</span>
              </p>

              <div>
                <p className="text-muted-foreground">Headline</p>
                <p className="mt-1 leading-5 text-foreground">
                  {draft.headline || "No headline added"}
                </p>
              </div>

              <div>
                <p className="text-muted-foreground">About</p>
                <p className="mt-1 whitespace-pre-wrap leading-5 text-foreground">
                  {draft.about}
                </p>
              </div>
            </div>
          </div>

          <div className="relative flex min-h-40 flex-col gap-3 overflow-hidden rounded-md border border-border bg-gray-50 p-4 dark:bg-card">
            <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#6366f1]/10 blur-3xl" />

            <div className="relative flex items-center gap-3">
              <div className="gradient-accent flex h-9 w-9 items-center justify-center rounded-sm">
                <Sparkles size={18} className="text-yellow-400" />
              </div>

              <h3 className="text-[14px] font-semibold text-foreground">
                You're Almost Done!
              </h3>
            </div>

            <p className="relative text-[12.5px] leading-5 text-muted-foreground">
              Looks great! Take a moment to review your information.
              You can always update your profile later.
            </p>
          </div>
        </div>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-500">
          {error}
        </p>
      )}

      <div className="flex items-center justify-between border-t border-border pt-4">
        <button
          type="button"
          onClick={onBack}
          disabled={submitting}
          className="flex h-10 cursor-pointer items-center gap-2 rounded-md border border-border bg-gray-100 px-5 text-[13px] font-medium text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50 dark:bg-card"
        >
          <ArrowLeft size={16} strokeWidth={1.8} />
          Back
        </button>

        <Button
          onClick={onSubmit}
          disabled={submitting}
          className="min-w-40 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? "Creating Profile..." : "Complete Profile"}
        </Button>
      </div>
    </div>
  );
}

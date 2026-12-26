
"use client";

import {
  Link2,
  Lightbulb,
  ArrowLeft,
  ArrowRight,
  Globe,
} from "lucide-react";
import {
  SiGithub,
  SiLinkerd,
  SiX,
  SiYoutube,
} from "@icons-pack/react-simple-icons";
import Button from "../ui/Button";
import Input from "../ui/Input";
import { isHttpUrl } from "@/lib/validation";

const FIELDS = [
  { key: "portfolioUrl", label: "Portfolio", icon: Globe },
  { key: "githubUrl", label: "GitHub", icon: SiGithub },
  { key: "linkedinUrl", label: "LinkedIn", icon: SiLinkerd },
  { key: "twitterUrl", label: "Twitter / X", icon: SiX },
  { key: "youtubeUrl", label: "YouTube", icon: SiYoutube },
] as const;

type LinkField = (typeof FIELDS)[number]["key"];

interface LinksFormProps {
  draft: Record<LinkField, string>;
  onFieldChange: (field: LinkField, value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function LinksForm({
  draft,
  onFieldChange,
  onNext,
  onBack,
}: LinksFormProps) {
  const isInvalid = (value: string) =>
    value.trim() !== "" && !isHttpUrl(value.trim());

  const hasInvalidLink = FIELDS.some(({ key }) =>
    isInvalid(draft[key])
  );

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex gap-4 border-b border-border pb-5">
        <div className="gradient-accent flex h-12 w-12 shrink-0 items-center justify-center rounded-xl">
          <Link2 size={22} className="text-white" />
        </div>

        <div>
          <h2 className="text-[22px] font-semibold text-foreground">
            Social Links
          </h2>

          <p className="mt-1 text-[13.5px] font-semibold text-muted-foreground">
            Connect your online presence with your DevNest profile.
          </p>

          <p className="text-[12.5px] text-muted-foreground">
            Add your portfolio and social profiles to help others discover your work.
          </p>
        </div>
      </div>

      {/* Links Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {FIELDS.map(({ key, label, icon: Icon }) => (
          <div
            key={key}
            className="group flex flex-col gap-3 rounded-xl border border-border bg-card/50 p-4 transition-all duration-200 hover:border-primary/40 hover:shadow-[0_4px_20px_rgba(99,102,241,0.06)]"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                <Icon size={18} strokeWidth={1.8} />
              </div>

              <div className="flex flex-col">
                <span className="text-sm font-semibold text-foreground">
                  {label}
                </span>

                <span className="text-[11px] text-muted-foreground">
                  Optional
                </span>
              </div>
            </div>

            <Input
              label=""
              value={draft[key]}
              onChange={(e) => onFieldChange(key, e.target.value)}
              placeholder="https://"
              error={
                isInvalid(draft[key])
                  ? "Enter a full link starting with https://"
                  : undefined
              }
            />
          </div>
        ))}
      </div>

      {/* Tip */}
      <div className="relative overflow-hidden rounded-xl border border-primary/20 bg-primary/5 px-5 py-4">
        <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-primary/10 blur-2xl" />

        <div className="relative flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-yellow-400/20 bg-yellow-400/10">
            <Lightbulb
              size={18}
              strokeWidth={1.8}
              className="text-yellow-500"
            />
          </div>

          <p className="text-[13px] leading-5 text-muted-foreground">
            <span className="font-semibold text-foreground">
              Pro tip:
            </span>{" "}
            Adding your portfolio and social links helps other developers
            explore your work, follow your journey, and build meaningful connections.
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between border-t border-border pt-6">
        <button
          type="button"
          onClick={onBack}
          className="flex h-11 cursor-pointer items-center gap-2 rounded-md border border-border bg-gray-100 px-6 text-[14px] font-medium text-foreground transition-colors hover:bg-muted dark:bg-card"
        >
          <ArrowLeft size={17} strokeWidth={1.8} />
          Back
        </button>

        <Button
          onClick={onNext}
          disabled={hasInvalidLink}
          className="min-w-35 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          icon={<ArrowRight size={18} strokeWidth={1.8} />}
        >
          Continue
        </Button>
      </div>
    </div>
  );
}


"use client";

import { useState } from "react";
import {
  Code2,
  X,
  Lightbulb,
  ArrowLeft,
  ArrowRight,
  Image,
} from "lucide-react";
import Button from "../ui/Button";

interface SkillsInterestsFormProps {
  draft: {
    skills: string[];
    interests: string[];
    imageUrls: string[];
  };
  onFieldChange: (
    field: "skills" | "interests" | "imageUrls",
    value: string[]
  ) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function SkillsInterestsForm({
  draft,
  onFieldChange,
  onNext,
  onBack,
}: SkillsInterestsFormProps) {
  const { skills, interests, imageUrls } = draft;

  const [skillInput, setSkillInput] = useState("");
  const [interestInput, setInterestInput] = useState("");
  const [imageUrlInput, setImageUrlInput] = useState("");
  const [imageUrlError, setImageUrlError] = useState("");

  const addSkill = (value: string) => {
    const trimmed = value.trim();

    if (
      trimmed &&
      !skills.some(
        (skill) => skill.toLowerCase() === trimmed.toLowerCase()
      ) &&
      skills.length < 20
    ) {
      onFieldChange("skills", [...skills, trimmed]);
    }

    setSkillInput("");
  };

  const addInterest = (value: string) => {
    const trimmed = value.trim();

    if (
      trimmed &&
      !interests.some(
        (interest) =>
          interest.toLowerCase() === trimmed.toLowerCase()
      ) &&
      interests.length < 20
    ) {
      onFieldChange("interests", [...interests, trimmed]);
    }

    setInterestInput("");
  };

  const addImageUrl = (value: string) => {
    const trimmed = value.trim();

    if (!trimmed) return;

    try {
      const url = new URL(trimmed);

      if (
        !["http:", "https:"].includes(url.protocol) ||
        !url.hostname.includes(".")
      ) {
        throw new Error("Invalid URL");
      }

      if (imageUrls.includes(trimmed)) {
        setImageUrlError("This image URL has already been added.");
        return;
      }

      onFieldChange("imageUrls", [...imageUrls, trimmed]);
      setImageUrlInput("");
      setImageUrlError("");
    } catch {
      setImageUrlError("Please enter a valid image URL.");
    }
  };

  const removeSkill = (skill: string) => {
    onFieldChange(
      "skills",
      skills.filter((item) => item !== skill)
    );
  };

  const removeInterest = (interest: string) => {
    onFieldChange(
      "interests",
      interests.filter((item) => item !== interest)
    );
  };

  const removeImageUrl = (url: string) => {
    onFieldChange(
      "imageUrls",
      imageUrls.filter((item) => item !== url)
    );
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex gap-4 border-b border-border pb-5">
        <div className="gradient-accent flex h-12 w-12 shrink-0 items-center justify-center rounded-xl">
          <Code2 size={22} className="font-semibold text-white" />
        </div>

        <div>
          <h2 className="text-[22px] font-semibold text-foreground">
            Skills & Interests
          </h2>

          <p className="text-[13.5px] font-semibold text-muted-foreground">
            Add your skills and topics you're interested in to help others discover your profile.
          </p>
        </div>
      </div>

      {/* Skills */}
      <div className="flex flex-col gap-2">
        <label className="flex items-center gap-1 text-[14.5px] font-medium text-foreground">
          Skills <span className="text-red-500">*</span>
        </label>

        <p className="-mt-2.5 text-[12.5px] text-muted-foreground">
          Add the technologies and tools you work with
        </p>

        <div className="group flex min-h-12 w-full flex-wrap items-center gap-2 rounded-md border border-border bg-background px-4 py-2.5 transition-colors focus-within:border-primary/50">
          {skills.map((skill) => (
            <span
              key={skill}
              className="devnest-tag flex items-center gap-2 rounded-lg px-3 py-1.5 text-[13px] text-foreground"
            >
              {skill}
              <button
                type="button"
                onClick={() => removeSkill(skill)}
                aria-label={`Remove ${skill}`}
              >
                <X size={14} />
              </button>
            </span>
          ))}

          <input
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addSkill(skillInput);
              }
            }}
            placeholder={
              skills.length ? "" : "e.g. React, TypeScript"
            }
            className="min-w-40 flex-1 bg-transparent text-sm outline-none"
          />

          <button
            type="button"
            onClick={() => addSkill(skillInput)}
            className="text-sm font-medium text-primary"
          >
            Add
          </button>
        </div>

        <p className="text-xs text-muted-foreground">
          Press Enter or Add. Maximum 20 skills.
        </p>
      </div>

      {/* Interests */}
      <div className="flex flex-col gap-2">
        <label className="flex items-center gap-1 text-[14.5px] font-medium text-foreground">
          Interests
        </label>

        <p className="-mt-2.5 text-[12.5px] text-muted-foreground">
          What topics or areas interest you?
        </p>

        <div className="group flex min-h-12 w-full flex-wrap items-center gap-2 rounded-md border border-border bg-background px-4 py-2.5 transition-colors focus-within:border-primary/50">
          {interests.map((interest) => (
            <span
              key={interest}
              className="devnest-tag flex items-center gap-2 rounded-lg px-3 py-1.5 text-[13px] text-foreground"
            >
              {interest}
              <button
                type="button"
                onClick={() => removeInterest(interest)}
                aria-label={`Remove ${interest}`}
              >
                <X size={14} />
              </button>
            </span>
          ))}

          <input
            value={interestInput}
            onChange={(e) => setInterestInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addInterest(interestInput);
              }
            }}
            placeholder={
              interests.length ? "" : "e.g. AI, Open Source, Web3"
            }
            className="min-w-40 flex-1 bg-transparent text-sm outline-none"
          />

          <button
            type="button"
            onClick={() => addInterest(interestInput)}
            className="text-sm font-medium text-primary"
          >
            Add
          </button>
        </div>

        <p className="text-xs text-muted-foreground">
          Maximum 20 interests.
        </p>
      </div>


      {/* Image URLs */}
      <div className="flex flex-col gap-3">
        <label className="flex items-center gap-1 text-[14.5px] font-medium text-foreground">
          Project Images
        </label>

        <p className="-mt-2.5 text-[12.5px] text-muted-foreground">
          Add image URLs showcasing your projects or work.
        </p>

        <div className="group flex min-h-12 w-full flex-wrap items-center gap-2 rounded-md border border-border bg-background px-4 py-2.5 transition-colors focus-within:border-primary/50">
          {imageUrls.map((url) => (
            <span
              key={url}
              className="devnest-tag flex max-w-full items-center gap-2 rounded-lg px-3 py-1.5 text-[13px] text-foreground"
            >
              <span className="max-w-64 truncate">{url}</span>

              <button
                type="button"
                onClick={() => removeImageUrl(url)}
                aria-label="Remove image URL"
                className="shrink-0"
              >
                <X size={14} />
              </button>
            </span>
          ))}

          <input
            type="url"
            value={imageUrlInput}
            onChange={(e) => {
              setImageUrlInput(e.target.value);
              setImageUrlError("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addImageUrl(imageUrlInput);
              }
            }}
            placeholder={imageUrls.length ? "" : "Paste an image URL..."}
            className="min-w-40 flex-1 bg-transparent text-sm outline-none"
          />

          <button
            type="button"
            onClick={() => addImageUrl(imageUrlInput)}
            className="text-sm font-medium text-primary"
          >
            Add
          </button>
        </div>

        {imageUrlError && (
          <p className="text-xs text-red-500">
            {imageUrlError}
          </p>
        )}

        <p className="text-xs text-muted-foreground">
          Only valid HTTP or HTTPS URLs are accepted.
        </p>

        {/* Image Previews */}
        {imageUrls.length > 0 && (
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {imageUrls.map((url) => (
              <div
                key={url}
                className="group relative aspect-square overflow-hidden rounded-xl border border-border bg-muted"
              >
                <img
                  src={url}
                  alt="Project preview"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                  <button
                    type="button"
                    onClick={() => removeImageUrl(url)}
                    className="rounded-full bg-white/90 p-2 text-black transition-transform hover:scale-110"
                    aria-label="Remove image"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Information */}
      <div className="relative overflow-hidden rounded-xl border border-primary/20 bg-card px-5 py-4">
        <div className="relative flex items-center gap-3">
          <Lightbulb size={20} className="shrink-0 text-primary" />

          <p className="text-[13px] leading-5 text-muted-foreground">
            Adding relevant skills makes it easier for developers to
            discover your profile and connect with you.
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between border-t border-border pt-6">
        <button
          type="button"
          onClick={onBack}
          className="h-11 px-6 rounded-md bg-gray-100 dark:bg-card border border-border flex items-center gap-2 text-[14px] font-medium text-foreground hover:bg-muted transition-colors cursor-pointer"
        >
          <ArrowLeft size={17} />
          Back
        </button>

        <Button
          onClick={onNext}
          disabled={skills.length === 0}
          className="min-w-35 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          icon={<ArrowRight size={18} />}
        >
          Continue
        </Button>
      </div>
    </div>
  );
}

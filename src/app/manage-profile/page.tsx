"use client";

import { useAuth } from "@clerk/nextjs";
import Loader from "@/components/Loader";
import { ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useProfile } from "@/hooks/useProfile";
import { Navbar } from "@/components/home/Navbar";
import Form from "@/components/manage-profile/Form";
import { useProfileStore } from "@/store/useProfileStore";
import LinksForm from "@/components/manage-profile/LinksForm";
import ReviewForm from "@/components/manage-profile/ReviewForm";
import LeftSidebar from "@/components/manage-profile/LeftSideBar";
import TopProgress from "@/components/manage-profile/TopProgress";
import AboutYouForm from "@/components/manage-profile/AboutYouForm";
import SkillsInterestsForm from "@/components/manage-profile/SkillsInsterestsForm";

type ProfileDraft = {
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
  imageUrls: string[];
  portfolioUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  twitterUrl: string;
  youtubeUrl: string;
};

const EMPTY_DRAFT: ProfileDraft = {
  name: "",
  bio: "",
  address: "",
  nationality: "",
  contactNumber: "",
  role: "",
  status: "",
  experience: "",
  headline: "",
  about: "",
  skills: [],
  interests: [],
  imageUrls: [],
  portfolioUrl: "",
  githubUrl: "",
  linkedinUrl: "",
  twitterUrl: "",
  youtubeUrl: "",
};

export default function ProfileSetupPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [draft, setDraft] = useState<ProfileDraft>(EMPTY_DRAFT);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();
  const { isLoaded, userId } = useAuth();
  const { status } = useProfile();
  const resetProfile = useProfileStore((state) => state.reset);

  const handleFieldChange = <K extends keyof ProfileDraft>(field: K, value: ProfileDraft[K]) => {
    setDraft((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleNext = () => {
    setCurrentStep((previous) => Math.min(previous + 1, 5));
  };

  const handleBack = () => {
    setCurrentStep((previous) => Math.max(previous - 1, 1));
  };

  useEffect(() => {
    if (status === "ready") {
      router.replace("/feed");
    }
  }, [status, router]);

  async function handleSubmit() {
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/users/profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...draft,
          imageUrls: draft.imageUrls,
        }),
      });

      const data = await response.json().catch(() => null);

      if (response.ok || data?.code === "PROFILE_EXISTS") {
        resetProfile();
        router.replace("/feed");
        return;
      }

      const invalidFields = Object.keys(data?.errors ?? {}).join(", ");

      setError(
        `${data?.message ?? "Something went wrong."}${invalidFields ? ` Check these fields: ${invalidFields}.` : ""
        }`
      );
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!isLoaded || !userId || status === "idle" || status === "loading" || status === "ready") {
    return <Loader fullScreen />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar variant="app" showAvatar />

      <main className="mx-auto max-w-300 px-4 py-6 sm:px-6 lg:px-16 lg:py-6">
        <div className="flex flex-col items-start gap-6 lg:flex-row lg:gap-3.5">
          <LeftSidebar currentStep={currentStep} />

          <section className="w-full min-w-0 flex-1 rounded-lg border border-border bg-card p-6 shadow-[0_20px_60px_rgba(0,0,0,0.12)] sm:px-8 sm:py-4">
            <TopProgress currentStep={currentStep} />

            <div className="mt-8">
              {currentStep === 1 && (
                <Form
                  draft={draft}
                  onFieldChange={handleFieldChange}
                  onNext={handleNext}
                />
              )}

              {currentStep === 2 && (
                <AboutYouForm
                  draft={draft}
                  onFieldChange={handleFieldChange}
                  onNext={handleNext}
                  onBack={handleBack}
                />
              )}

              {currentStep === 3 && (
                <SkillsInterestsForm
                  draft={draft}
                  onFieldChange={handleFieldChange}
                  onNext={handleNext}
                  onBack={handleBack}
                />
              )}

              {currentStep === 4 && (
                <LinksForm
                  draft={draft}
                  onFieldChange={handleFieldChange}
                  onNext={handleNext}
                  onBack={handleBack}
                />
              )}

              {currentStep === 5 && (
                <ReviewForm
                  draft={draft}
                  onBack={handleBack}
                  onSubmit={handleSubmit}
                  submitting={submitting}
                  error={error}
                />
              )}
            </div>
          </section>
        </div>

        <div className="mt-6 flex items-center justify-center gap-1 px-2 text-center text-[12.5px] font-semibold text-muted-foreground">
          <ShieldCheck
            size={20}
            strokeWidth={1.6}
            className="shrink-0 text-muted-foreground"
            aria-hidden="true"
          />

          <span>
            Your information is secure and will never be shared without your
            permission.
          </span>
        </div>
      </main>
    </div>
  );
}
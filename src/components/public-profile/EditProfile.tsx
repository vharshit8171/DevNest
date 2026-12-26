"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import Input from "@/components/ui/Input";
import { LIMITS } from "@/lib/validation";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import Textarea from "@/components/ui/Textarea";
import type { UserProfile } from "@/types/types";
import { useProfileStore } from "@/store/useProfileStore";

type EditForm = {
  name: string;
  headline: string;
  bio: string;
  about: string;
};

export function EditProfile({ profile }: { profile: UserProfile }) {
  const router = useRouter();
  const update = useProfileStore((state) => state.update);
  const remove = useProfileStore((state) => state.remove);

  const [form, setForm] = useState<EditForm | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setError("");

    try {
      await action();
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Something went wrong.",
      );
    } finally {
      setBusy(false);
    }
  }

  if (!form) {
    return (
      <Button
        variant="secondary"
        onClick={() =>
          setForm({
            name: profile.name,
            headline: profile.headline ?? "",
            bio: profile.bio,
            about: profile.about,
          })
        }
        className="h-10 gap-2 rounded-lg border border-border bg-muted/70 px-4 text-sm font-semibold text-foreground transition hover:bg-muted cursor-pointer"
      >
        <Pencil className="size-4" />
        Edit Profile
      </Button>
    );
  }

  return (
    <div className="flex flex-col gap-3 px-5 py-4">
      <Input
        label="Name"
        maxLength={LIMITS.name}
        value={form.name}
        onChange={(event) =>
          setForm({ ...form, name: event.target.value })
        }
      />

      <Input
        label="Headline"
        maxLength={LIMITS.headline}
        value={form.headline}
        onChange={(event) =>
          setForm({ ...form, headline: event.target.value })
        }
      />

      <Textarea
        label="Bio"
        maxLength={LIMITS.bio}
        currentLength={form.bio.length}
        value={form.bio}
        onChange={(event) =>
          setForm({ ...form, bio: event.target.value })
        }
      />

      <Textarea
        label="About"
        maxLength={LIMITS.about}
        currentLength={form.about.length}
        value={form.about}
        onChange={(event) =>
          setForm({ ...form, about: event.target.value })
        }
      />

      {error && (
        <p role="alert" className="text-sm text-red-500">
          {error}
        </p>
      )}

      {confirming && (
        <p className="text-sm text-red-500">
          Are you sure you want to delete your profile? This action cannot be
          undone.
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        <Button
          disabled={busy}
          onClick={() =>
            run(async () => {
              await update(form);
              setForm(null);
            })
          }
        >
          Save changes
        </Button>

        <Button
          variant="secondary"
          disabled={busy}
          onClick={() => {
            setForm(null);
            setConfirming(false);
            setError("");
          }}
        >
          Cancel
        </Button>

        <Button
          variant="secondary"
          disabled={busy}
          className="ml-auto text-red-500"
          onClick={() => {
            if (!confirming) {
              setConfirming(true);
              return;
            }

            void run(async () => {
              await remove();
              router.replace("/manage-profile");
            });
          }}
        >
          {confirming ? "Confirm delete" : "Delete profile"}
        </Button>
      </div>
    </div>
  );
}
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

// This page handles post-login redirection by checking whether the user already has a DevNest profile and directing them to the appropriate page.
export default async function AuthCallbackPage() {
  // Check whether the logged-in user already has a DevNest profile.
  const user = await getCurrentUser();

  // Existing users are redirected directly to the feed.
  if (user) {
    redirect("/feed");
  }

  // New users are redirected to complete their profile.
  redirect("/manage-profile");
}
"use client";

import Link from "next/link";
import { useClerk } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import { Bookmark, FileText, Home, LogOut, Search, Settings, UserRound, Users, } from "lucide-react";

const navigation = [
  { label: "Home", href: "/feed", icon: Home },
  { label: "Explore", href: "/feed/explore", icon: Search },
  { label: "Posts", href: "/feed/posts", icon: FileText },
  { label: "Saved", href: "/feed/saved", icon: Bookmark },
  { label: "Communities", href: "/feed/communities", icon: Users },
  { label: "Profile", href: "/public-profile", icon: UserRound },
  { label: "Settings", href: "/feed/settings", icon: Settings },
];

export default function HomeSidebar() {
  const pathname = usePathname();
  const { signOut } = useClerk();

  return (
    <aside className="sticky top-24 rounded-md border border-border/70 bg-card/95 p-2.5 shadow-sm backdrop-blur-sm">
      <div className="mb-1.5 px-2.5 pb-2.5 pt-1">
        <p className="text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground/70">
          Navigation
        </p>
      </div>

      <nav className="space-y-0.5">
        {navigation.map((item) => {
          const Icon = item.icon;

          const isActive =
            item.href === "/feed"
              ? pathname === "/feed"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group relative flex w-full items-center cursor-pointer gap-2 rounded-md px-2.5 py-2.5 text-sm font-medium transition-all ${isActive
                  ? "bg-primary/10 text-foreground"
                  : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                }`}
            >
              <span
                className={`flex size-9 shrink-0 items-center justify-center rounded-sm ${isActive
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/60 text-muted-foreground"
                  }`}
              >
                <Icon className="size-4.5" />
              </span>

              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="my-2 h-px bg-border/70" />

      <button
        type="button"
        onClick={() => signOut({ redirectUrl: "/sign-in" })}
        className="flex w-full items-center gap-2 rounded-md cursor-pointer px-2.5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-red-500/10 hover:text-red-500"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-sm bg-muted/60">
          <LogOut className="size-4.5" />
        </span>

        Sign out
      </button>
    </aside>
  );
}
import { clerkMiddleware, } from "@clerk/nextjs/server";

// Routes that visitors can access without logging in.
const publicRoutes = ["/", "/sign-in(.*)",];

// Checks whether the requested route is public.
function isPublicRoute(pathname: string) {
  return publicRoutes.some(
    (route) =>
      pathname === route ||
      (route !== "/" && pathname.startsWith(`${route}/`))
  ) || pathname.startsWith("/api/webhooks/");
}

// Clerk middleware checks authentication before allowing access to routes matched by the configuration below.
export default clerkMiddleware(async (auth, req) => {
  // Skip authentication protection for explicitly public routes.
  const pathname = req.nextUrl.pathname;
  if (isPublicRoute(pathname)) {
    return;
  }

  // Require an authenticated Clerk session for all other routes.
  // Unauthenticated page requests are redirected to sign-in,
  // while protected API requests are denied.
  await auth.protect();
});

// Determines which incoming requests should pass through Clerk middleware.
export const config = {
  matcher: [
    // Run middleware for application routes while excluding
    // Next.js internals and common static assets.
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",

    // Always include Clerk's internal proxy routes.
    "/__clerk/:path*",

    // Always include API and tRPC routes so they receive authentication checks.
    "/(api|trpc)(.*)",
  ],
};

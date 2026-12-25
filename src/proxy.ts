import { clerkMiddleware } from "@clerk/nextjs/server";

// Routes that visitors can access without logging in.
const publicRoutes = ["/", "/sign-in", "/sign-up"];

// Checks whether the requested route is public.
function isPublicRoute(pathname: string) {
  return (
    publicRoutes.some(
      (route) =>
        pathname === route ||
        (route !== "/" && pathname.startsWith(`${route}/`))
    ) || pathname.startsWith("/api/webhooks/")
  );
}

// Clerk middleware checks authentication before allowing access to protected routes.
export default clerkMiddleware(async (auth, req) => {
  const pathname = req.nextUrl.pathname;

  // Allow visitors to access public routes without logging in.
  if (isPublicRoute(pathname)) {
    return;
  }

  // Require an authenticated Clerk session for all other routes.
  await auth.protect();
});

// Determines which incoming requests should pass through Clerk middleware.
export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/__clerk/:path*",
    "/(api|trpc)(.*)",
  ],
};

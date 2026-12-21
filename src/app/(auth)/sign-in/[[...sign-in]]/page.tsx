import { Suspense } from "react";
import {
    SignIn,
    ClerkLoading,
    ClerkLoaded,
} from "@clerk/nextjs";
import Loader from "@/components/Loader";

export default function SignInPage() {
    return (
        <main className="dark relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-12 text-foreground">

            {/* Background glow (uses your .gradient-glow utility) */}
            <div
                aria-hidden
                className="gradient-glow pointer-events-none absolute -top-48 left-1/2 h-128 w-3xl max-w-full -translate-x-1/2 opacity-80"
            />

            <Suspense fallback={<Loader text="Loading sign-in..." fullScreen />}>
                <ClerkLoading>
                    <Loader text="Loading sign-in..." fullScreen />
                </ClerkLoading>

                <ClerkLoaded>
                    <div className="relative z-10 w-full max-w-md">
                        <SignIn
                            withSignUp
                            forceRedirectUrl="/auth-callback"
                            signUpForceRedirectUrl="/auth-callback"
                            appearance={{
                                // Keep your existing appearance configuration.
                            }}
                        />

                        {/* Footer */}
                        <p className="mt-3 font-semibold text-xs text-muted-foreground">
                            By continuing, you agree to DevNest&apos;s{" "}
                            <span className="text-foreground">Terms of Service</span>{" "}
                            and{" "}
                            <span className="text-foreground">Privacy Policy</span>.
                        </p>
                    </div>
                </ClerkLoaded>
            </Suspense>
        </main>
    );
}

// - SignIn: Clerk's prebuilt authentication component.
// - withSignUp: Allows new users to register through the same component.
// - Suspense: Provides the required React boundary for the component's URL-dependent rendering.



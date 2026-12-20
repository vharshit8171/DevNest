import { Suspense } from "react";
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
    return (
        <main className="dark relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-12 text-foreground">

            {/* Background glow (uses your .gradient-glow utility) */}
            <div
                aria-hidden
                className="gradient-glow pointer-events-none absolute -top-48 left-1/2 h-128 w-3xl max-w-full -translate-x-1/2 opacity-80"
            />

            <div className="relative z-10 w-full max-w-md">
                <Suspense>
                    <SignIn
                        withSignUp
                        appearance={{
                            variables: {
                                colorPrimary: "#3a42cc",          // --primary (dark)
                                colorBackground: "#0a0d14",       // --card
                                colorInput: "#0b0c19",  // --muted
                                colorInputForeground: "#f0f1f4",        // --foreground
                                colorForeground: "#f0f1f4",             // --foreground
                                colorMutedForeground: "#7c7f88",    // --muted-foreground
                                colorNeutral: "#f0f1f4",
                                colorDanger: "#f87171",
                                borderRadius: "0.3rem",          // --radius
                                fontFamily: "inherit",
                            },

                            elements: {
                                rootBox: "w-full",
                                cardBox: "w-full shadow-none",
                                card: "w-full border border-border bg-card shadow-2xl shadow-black/40",

                                headerTitle: "font-semibold text-foreground",
                                headerSubtitle: "text-muted-foreground",

                                socialButtonsBlockButton:
                                    "border border-border bg-muted text-foreground transition-colors hover:border-[#2a3042] hover:bg-[#10121f]",
                                socialButtonsBlockButtonText:
                                    "font-medium text-foreground",

                                dividerLine: "bg-border",
                                dividerText: "text-muted-foreground",

                                formFieldLabel: "text-muted-foreground",
                                formFieldInput:
                                    "border border-border bg-muted text-foreground placeholder:text-muted-foreground focus:border-[#254ad7] focus:ring-2 focus:ring-[#254ad7]/25",
                                formFieldInputShowPasswordButton:
                                    "text-muted-foreground hover:text-foreground",

                                formButtonPrimary:
                                    "bg-linear-to-r from-[#254ad7] to-[#6a4ae5] font-semibold text-white shadow-none transition hover:brightness-110",

                                footer: "bg-transparent",
                                footerActionText: "text-muted-foreground",
                                footerActionLink:
                                    "font-medium text-[#8d8fba] transition-colors hover:text-foreground",

                                identityPreviewText: "text-foreground",
                                identityPreviewEditButton: "text-[#8d8fba] hover:text-foreground",

                                formFieldErrorText: "text-red-400",
                                alertText: "text-foreground",
                            },
                        }}
                    />
                </Suspense>

                {/* Footer */}
                <p className="mt-3 font-semibold text-xs text-muted-foreground">
                    By continuing, you agree to DevNest&apos;s{" "}
                    <span className="text-foreground">Terms of Service</span>{" "}
                    and{" "}
                    <span className="text-foreground">Privacy Policy</span>.
                </p>

            </div>
        </main>
    );
}

// - SignIn: Clerk's prebuilt authentication component.
// - withSignUp: Allows new users to register through the same component.
// - Suspense: Provides the required React boundary for the component's URL-dependent rendering.
type LoaderProps = {
    text?: string;
    fullScreen?: boolean;
    size?: "sm" | "md" | "lg";
};

export default function Loader({text = "Loading...", fullScreen = false, size = "md",}: LoaderProps) {
    const sizes = {
        sm: "h-6 w-6 border-2",
        md: "h-10 w-10 border-[3px]",
        lg: "h-14 w-14 border-4",
    };

    return (
        <div className={`flex flex-col items-center justify-center gap-4 ${fullScreen ? "min-h-screen" : "w-full py-10"
                }`}
            role="status"
            aria-live="polite"
        >
            <div className="relative flex items-center justify-center">
                {/* Subtle gradient glow */}
                <div className="gradient-glow absolute h-24 w-24 rounded-full opacity-80" />

                {/* Animated spinner */}
                <div
                    className={`relative animate-spin rounded-full border-border border-t-transparent ${sizes[size]}`}
                    style={{
                        borderTopColor: "var(--accent-from)",
                        borderRightColor: "var(--accent-to)",
                    }}
                />
            </div>

            {text && (
                <p className="text-sm font-medium text-muted-foreground">
                    {text}
                </p>
            )}
        </div>
    );
}

import { Search } from "lucide-react";

type ExploreEmptyStateProps = {
    onClear: () => void;
};

export default function ExploreEmptyState({
    onClear,
}: ExploreEmptyStateProps) {
    return (
        <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-muted text-muted-foreground">
                <Search className="h-5 w-5" aria-hidden="true" />
            </div>

            <h2 className="mt-4 text-lg font-semibold">
                Nothing to explore just yet
            </h2>

            <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
                Try a different search, or clear it to see what the
                DevNest community is discovering.
            </p>

            <button
                type="button"
                onClick={onClear}
                className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
                Clear search
            </button>
        </div>
    );
}
import { ArrowRight } from "lucide-react";
import { ExploreTopic } from "@/types/types";

type TopicSectionProps = {
  topics: ExploreTopic[];
  onBrowse: () => void;
  onSelectTopic: (tag: string) => void;
};

export default function TopicSection({
  topics,
  onBrowse,
  onSelectTopic,
}: TopicSectionProps) {
  return (
    <section
      aria-labelledby="popular-topics-heading"
      className="rounded-md border border-violet-100/60 bg-[#FDFCFF] p-4 sm:p-5 dark:border-violet-500/10 dark:bg-violet-500/2"
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <h2 id="popular-topics-heading" className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
            Popular topics
          </h2>

          <p className="mt-1 text-sm font-semibold text-muted-foreground">
            Trending discussions, ideas and resources in the DevNest community.
          </p>
        </div>

        <button
          type="button"
          onClick={onBrowse}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-sm px-2.5 py-2 text-sm font-medium text-primary transition hover:bg-primary/5 cursor-pointer"
        >
          Browse
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </div>

      {topics.length > 0 ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {topics.map((topic) => (
            <button
              key={topic.tag}
              type="button"
              onClick={() => onSelectTopic(topic.tag)}
              className="group flex min-w-0 items-start gap-3 rounded-xl border border-border/70 bg-white p-3 text-left shadow-sm transition duration-200 cursor-pointer hover:border-primary/30 hover:shadow-md hover:shadow-primary/5 dark:bg-card sm:p-3.5"
            >
              <div
                className={`grid size-12.5 shrink-0 place-items-center rounded-lg bg-linear-to-br ${topic.tint} text-base font-bold text-foreground`}
              >
                {topic.icon}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="truncate text-[0.98rem] font-semibold text-foreground transition-colors group-hover:text-primary">
                  {topic.name}
                </h3>

                <p className="mt-1 truncate text-sm font-semibold text-muted-foreground">
                  {topic.detail}
                </p>

                <div className="mt-1.5 flex min-w-0 items-center gap-2">
                  <span className="truncate text-xs font-medium text-primary/80">
                    {topic.tag}
                  </span>

                  <span className="size-1 shrink-0 rounded-full bg-muted-foreground/40" />

                  <span className="truncate text-xs text-muted-foreground">
                    {topic.activity}
                  </span>
                </div>
              </div>

              <span className="grid size-8 shrink-0 place-items-center rounded-md border border-border/70 text-muted-foreground transition group-hover:border-primary/20 group-hover:bg-primary/10 group-hover:text-primary">
                <ArrowRight
                  className="size-3.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-dashed border-border bg-background/70 px-4 py-6 text-center text-sm text-muted-foreground">
          No matches in this section.
        </p>
      )}
    </section>
  );
}
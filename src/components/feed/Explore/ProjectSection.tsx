import { ArrowRight, Globe } from "lucide-react";

type Project = {
  name: string;
  detail: string;
  meta: string;
  initials: string;
  tint: string;
};

type ProjectSectionProps = {
  projects: Project[];
  onExploreProject?: (name: string) => void;
};

export default function ProjectSection({
  projects,
  onExploreProject,
}: ProjectSectionProps) {
  return (
    <section aria-labelledby="projects-heading">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Learn by making
        </p>

        <h2
          id="projects-heading"
          className="mt-1 text-xl font-semibold"
        >
          Projects &amp; challenges
        </h2>
      </div>

      {projects.length ? (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.name}
              className="rounded-2xl border border-border bg-card p-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <div
                  className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${project.tint} text-xs font-bold text-white`}
                >
                  {project.initials}
                </div>

                <Globe
                  className="h-4 w-4 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>

              <h3 className="font-semibold">
                {project.name}
              </h3>

              <p className="mt-1 min-h-10 text-sm leading-5 text-muted-foreground">
                {project.detail}
              </p>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3">
                <span className="text-xs text-muted-foreground">
                  {project.meta}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    onExploreProject?.(project.name)
                  }
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-primary transition hover:bg-muted"
                  aria-label={`Explore ${project.name}`}
                >
                  <ArrowRight
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyLine />
      )}
    </section>
  );
}

function EmptyLine() {
  return (
    <p className="rounded-xl border border-dashed border-border px-4 py-6 text-center text-sm text-muted-foreground">
      No matches in this section.
    </p>
  );
}
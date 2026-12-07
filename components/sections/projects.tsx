import { ArrowRight, ArrowUpRight, Image as ImageIcon } from "lucide-react";

import { Section, SectionHeading } from "@/components/shared/section";
import { Placeholder, PlaceholderChip } from "@/components/shared/placeholder";
import { ProjectGallery } from "@/components/shared/project-gallery";
import { Reveal } from "@/components/shared/reveal";
import { GithubIcon } from "@/components/shared/social-icons";
import { projects } from "@/data/site";

type Project = (typeof projects)[number];

// Always three cards: your projects first (from data/site.ts), then empty slots.
const slots: (Project | null)[] = Array.from(
  { length: 3 },
  (_, i) => projects[i] ?? null,
);

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        id="projects"
        index="03"
        title="Featured projects"
        action={
          <a
            href="#projects"
            className="group hidden shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-brand sm:inline-flex"
          >
            View all
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        }
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {slots.map((project, i) => {
          const num = String(i + 1).padStart(2, "0");
          return (
            <Reveal key={num} delay={i * 0.1}>
              {project ? (
                <ProjectCard project={project} num={num} />
              ) : (
                <EmptyCard num={num} />
              )}
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

const cardClass =
  "group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-strong/50";

function ProjectCard({ project, num }: { project: Project; num: string }) {
  // The arrow opens the live demo if there is one, otherwise the code on GitHub
  const mainLink = project.demo || project.github;

  return (
    <article className={cardClass}>
      <div className="relative overflow-hidden border-b border-border">
        {project.images.length > 0 ? (
          <ProjectGallery images={project.images} title={project.title} />
        ) : (
          <Placeholder
            label="Screenshot coming soon"
            icon={ImageIcon}
            className="aspect-[16/10] rounded-none border-0 transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-start gap-4">
          <span className="text-3xl font-bold leading-none text-brand">
            {num}
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold uppercase tracking-tight">
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-xs uppercase tracking-wider text-subtle">
              {project.category}
            </p>
          </div>
          {mainLink && (
            <a
              href={mainLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title}`}
              className="grid size-9 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-brand-strong hover:bg-primary hover:text-primary-foreground group-hover:border-brand-strong"
            >
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        {project.tech.length > 0 && (
          <ul
            className="mt-auto flex flex-wrap gap-2"
            aria-label="Technologies used"
          >
            {project.tech.map((t) => (
              <li
                key={t}
                className="inline-flex items-center rounded-md border border-border bg-background/60 px-2.5 py-1 font-mono text-xs text-foreground"
              >
                {t}
              </li>
            ))}
          </ul>
        )}

        {(project.github || project.demo) && (
          <div className="mt-auto flex flex-wrap gap-4 border-t border-border pt-4 font-mono text-xs uppercase tracking-wider">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-brand"
              >
                <GithubIcon className="size-4" />
                View code
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-brand"
              >
                <ArrowUpRight className="size-4" aria-hidden="true" />
                Live demo
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

/** An empty slot, kept until you add another project in data/site.ts. */
function EmptyCard({ num }: { num: string }) {
  return (
    <article className={cardClass}>
      <div className="overflow-hidden border-b border-border">
        <Placeholder
          label="Project screenshot"
          icon={ImageIcon}
          className="aspect-[16/10] rounded-none border-0 transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-start gap-4">
          <span className="text-3xl font-bold leading-none text-brand">
            {num}
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold uppercase tracking-tight">
              Project title
            </h3>
            <p className="mt-1 font-mono text-xs uppercase tracking-wider text-subtle">
              Category / type
            </p>
          </div>
        </div>
        <div className="mt-auto flex flex-wrap gap-2">
          <PlaceholderChip label="Tech" />
          <PlaceholderChip label="Tech" />
          <PlaceholderChip label="Tech" />
        </div>
      </div>
    </article>
  );
}

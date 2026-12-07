import { Monitor, Server, Smartphone, Sparkles, Wrench } from "lucide-react";

import { Section, SectionHeading } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";
import { aiTools, skills } from "@/data/site";

// Skills come from data/site.ts; icons follow the card order.
const icons = [Monitor, Server, Smartphone, Wrench];
const groups = skills.map((group, i) => ({ ...group, icon: icons[i % icons.length] }));

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        id="skills"
        index="02"
        title="Skills & tech stack"
        description="Technologies and tools, grouped by area."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map(({ title, items, icon: Icon }, i) => (
          <Reveal key={title} delay={i * 0.08}>
            <article className="group h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand-strong/50">
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-brand-strong/10 text-brand transition-colors group-hover:bg-brand-strong/20">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs text-subtle">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-md border border-border bg-background/60 px-2.5 py-1 font-mono text-xs text-foreground transition-colors group-hover:border-brand-strong/40"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}

        {/* AI tools: full-width card under the skill groups */}
        {aiTools.length > 0 && (
          <Reveal delay={groups.length * 0.08} className="sm:col-span-2 lg:col-span-4">
            <article className="relative overflow-hidden rounded-2xl border border-brand-strong/40 bg-gradient-to-r from-brand-strong/15 via-card to-card p-6">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-10">
                <div className="flex shrink-0 items-center gap-4 md:w-56">
                  <span className="grid size-11 place-items-center rounded-xl bg-brand-strong/20 text-brand">
                    <Sparkles className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">AI tools</h3>
                    <p className="font-mono text-xs uppercase tracking-wider text-subtle">AI-assisted workflow</p>
                  </div>
                </div>
                <ul className="grid flex-1 gap-3 sm:grid-cols-3">
                  {aiTools.map((tool) => (
                    <li key={tool.name} className="rounded-xl border border-border bg-background/60 px-4 py-3">
                      <p className="font-semibold">{tool.name}</p>
                      <p className="mt-0.5 font-mono text-xs text-subtle">{tool.use}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        )}
      </div>
    </Section>
  );
}

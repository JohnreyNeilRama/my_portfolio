import { ClipboardList, CodeXml, FlaskConical, PenTool, Quote, Rocket, Sparkles } from "lucide-react";

import { Section, SectionHeading } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";
import { processSteps } from "@/data/site";

// Step text comes from data/site.ts; icons follow the step order.
const icons = [ClipboardList, PenTool, CodeXml, FlaskConical, Rocket];
const steps = processSteps.map((step, i) => ({ ...step, icon: icons[i % icons.length] }));

export function Process() {
  return (
    <Section id="process">
      <SectionHeading id="process" index="07" title="How I build" />

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Steps */}
        <ol className="relative flex flex-col gap-2 lg:col-span-2">
          <span
            className="absolute bottom-6 left-[1.375rem] top-6 w-px bg-brand-strong/30"
            aria-hidden="true"
          />
          {steps.map(({ title, description, ai, icon: Icon }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.08}>
                <div className="group relative flex items-center gap-5 rounded-xl p-2 transition-colors hover:bg-card">
                  <span className="relative grid size-11 shrink-0 place-items-center rounded-full border border-brand-strong/50 bg-background text-brand transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="w-8 font-mono text-sm text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h3 className="font-semibold uppercase tracking-wide">{title}</h3>
                      {ai && (
                        <span className="inline-flex items-center gap-1 rounded-md border border-brand-strong/40 bg-brand-strong/10 px-2 py-0.5 font-mono text-[11px] text-brand">
                          <Sparkles className="size-3" aria-hidden="true" />
                          <span className="sr-only">AI tool: </span>
                          {ai}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-subtle">{description}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Quote / currently-building panel */}
        <Reveal delay={0.2}>
          <aside className="relative flex h-full min-h-72 flex-col justify-between overflow-hidden rounded-2xl bg-brand-deep p-7 text-white">
            <div
              className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-white/10 blur-2xl"
              aria-hidden="true"
            />
            <Quote className="size-10 text-white/80" aria-hidden="true" />
            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-wider text-white/75">
                Currently building
              </p>
              <div className="mt-3 rounded-xl border border-dashed border-white/40 p-4 text-sm text-white/85">
                A personal quote or what you&apos;re working on right now
              </div>
              <p className="mt-6 font-mono text-xs uppercase tracking-wider text-white/75">
                — Your signature
              </p>
            </div>
          </aside>
        </Reveal>
      </div>
    </Section>
  );
}

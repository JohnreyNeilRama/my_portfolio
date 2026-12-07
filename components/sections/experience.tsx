import { Section, SectionHeading } from "@/components/shared/section";
import { Placeholder } from "@/components/shared/placeholder";
import { Reveal } from "@/components/shared/reveal";

const slots = [1, 2];

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        id="experience"
        index="04"
        title="Experience"
        description="Jobs, internships, OJT and freelance work."
      />

      <ol className="relative ml-2 border-l border-brand-strong/30">
        {slots.map((slot, i) => (
          <li key={slot} className="relative pb-12 pl-8 last:pb-0 md:pl-12">
            <span
              className="absolute -left-[7px] top-1.5 size-3.5 rounded-full border-2 border-brand-strong bg-background"
              aria-hidden="true"
            />
            <Reveal delay={i * 0.1}>
              <div className="grid gap-4 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-brand">
                    Start — End
                  </p>
                  <h3 className="mt-2 text-lg font-semibold">Role / position</h3>
                  <p className="text-sm text-muted-foreground">Company or organization</p>
                </div>
                <Placeholder
                  label="What you did and what you achieved"
                  className="h-28 md:col-span-8"
                />
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

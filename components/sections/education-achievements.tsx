import { Award, GraduationCap } from "lucide-react";

import { Container, SectionHeading } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";

const achievementSlots = [1, 2, 3];

/** Education (05) and Achievements & certifications (06), side by side on desktop. */
export function EducationAchievements() {
  return (
    <div className="border-t border-border py-20 md:py-28">
      <Container className="grid gap-16 lg:grid-cols-2 lg:gap-12">
        <section id="education" aria-labelledby="education-title" className="scroll-mt-24">
          <SectionHeading id="education" index="05" title="Education" />
          <Reveal>
            <article className="flex gap-4 rounded-2xl border border-border bg-card p-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-strong/10 text-brand">
                <GraduationCap className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold">Degree / program</h3>
                  <span className="font-mono text-xs text-brand">Year — Year</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">School / university</p>
              </div>
            </article>
          </Reveal>
        </section>

        <section id="achievements" aria-labelledby="achievements-title" className="scroll-mt-24">
          <SectionHeading id="achievements" index="06" title="Achievements" />
          <ul className="flex flex-col gap-3">
            {achievementSlots.map((slot, i) => (
              <li key={slot}>
                <Reveal delay={i * 0.08}>
                  <article className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-brand-strong/50">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-strong/10 text-brand">
                      <Award className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold">Achievement or certificate title</h3>
                      <p className="mt-0.5 font-mono text-xs text-subtle">Issuer · Year</p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </div>
  );
}

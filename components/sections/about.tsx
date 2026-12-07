import Image from "next/image";
import { Briefcase, GraduationCap, Languages, MapPin, User } from "lucide-react";

import { Section, SectionHeading } from "@/components/shared/section";
import { Placeholder } from "@/components/shared/placeholder";
import { Reveal } from "@/components/shared/reveal";
import { about, site } from "@/data/site";

// An empty value shows as "—" until you fill it in.
const facts = [
  { label: "Location", value: site.location, icon: MapPin },
  { label: "Focus", value: about.focus, icon: Briefcase },
  { label: "Education", value: about.education, icon: GraduationCap },
  { label: "Languages", value: about.languages, icon: Languages },
];

export function About() {
  return (
    <Section id="about">
      <SectionHeading id="about" index="01" title="About me" />

      <div className="grid gap-8 md:grid-cols-5 md:gap-12">
        <Reveal className="md:col-span-2">
          {about.photo ? (
            // Cut-out photo standing on a soft cobalt panel
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-brand-strong/25 via-card to-card">
              <div
                className="pointer-events-none absolute left-1/2 top-[18%] size-2/3 -translate-x-1/2 rounded-full bg-brand/30 blur-3xl"
                aria-hidden="true"
              />
              <Image
                src={about.photo}
                alt={`${site.name} smiling`}
                fill
                sizes="(min-width: 1152px) 26rem, (min-width: 768px) 40vw, 100vw"
                className="object-contain object-bottom"
              />
            </div>
          ) : (
            <Placeholder label="Secondary photo or illustration" icon={User} className="aspect-square" />
          )}
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-6 md:col-span-3">
          <p className="text-lg leading-relaxed text-muted-foreground">{about.story}</p>

          <dl className="grid grid-cols-2 gap-3">
            {facts.map(({ label, value, icon: Icon }) => (
              <div key={label} className="rounded-xl border border-border bg-card p-4">
                <dt className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-subtle">
                  <Icon className="size-3.5 text-brand" aria-hidden="true" />
                  {label}
                </dt>
                <dd className="mt-2 text-sm text-muted-foreground">{value || "—"}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}

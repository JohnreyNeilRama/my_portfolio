import { ArrowRight, Globe, Mail, MapPin, Phone, Sparkle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/shared/section";
import { Placeholder } from "@/components/shared/placeholder";
import { Reveal } from "@/components/shared/reveal";
import { site } from "@/data/site";

// Values come from data/site.ts. `href` makes the row clickable.
const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: Mail },
  {
    label: "GitHub",
    value: site.github.replace(/^https?:\/\//, ""),
    href: site.github,
    icon: Globe,
  },
  { label: "Phone", value: site.phone, href: `tel:${site.phone}`, icon: Phone },
  { label: "Location", value: site.location, href: "", icon: MapPin },
].filter((c) => c.value); // rows with no value (e.g. no phone) are hidden

export function Contact() {
  return (
    <Section id="contact">
      <SectionHeading id="contact" index="08" title="Contact" />

      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="flex items-start gap-3 text-4xl font-bold uppercase leading-[1.05] tracking-tight sm:text-5xl">
            Let&apos;s work
            <br />
            together
            <Sparkle className="mt-1 size-6 shrink-0 text-brand" aria-hidden="true" />
          </p>
          <Placeholder
            label="A short line inviting people to reach out"
            className="mt-6 h-20"
          />
          <Button asChild size="lg" className="mt-8 h-11 px-5 hover:bg-brand-strong">
            <a href={`mailto:${site.email}`}>
              Say hello
              <ArrowRight data-icon="inline-end" />
            </a>
          </Button>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="divide-y divide-border border-y border-border">
            {channels.map(({ label, value, href, icon: Icon }) => (
              <li key={label} className="flex items-center gap-4 py-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-brand-strong/50 text-brand">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-subtle">{label}</p>
                  {href && value ? (
                    <a
                      href={href}
                      className="break-words text-foreground transition-colors hover:text-brand"
                      {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="break-words text-muted-foreground">{value || "—"}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <Placeholder
            label="Contact form (added in a later step)"
            className="mt-6 h-24"
          />
        </Reveal>
      </div>
    </Section>
  );
}

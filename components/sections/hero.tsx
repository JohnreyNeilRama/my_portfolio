import Image from "next/image";
import { ArrowRight, Download, Globe, Mail, Sparkle, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";
import { GithubIcon, LinkedinIcon } from "@/components/shared/social-icons";
import { hero, site } from "@/data/site";

// Links come from data/site.ts; an empty one (e.g. no LinkedIn) is hidden.
const socials = [
  { label: "GitHub", href: site.github, icon: GithubIcon },
  { label: "LinkedIn", href: site.linkedin, icon: LinkedinIcon },
  { label: "Email", href: `mailto:${site.email}`, icon: Mail },
].filter((s) => s.href);

// The list is doubled so the band is always wider than the screen, then doubled
// again in the markup so the scroll loops without a gap.
const ticker = [...hero.technologies, ...hero.technologies];

/**
 * Portrait-first hero: your photo in the center, a giant outlined word behind it,
 * name and intro on the left, tagline and stats on the right.
 */
export function Hero() {
  const [first, ...rest] = site.name.split(" ");

  return (
    // -mt-16 slides the hero up under the sticky navbar so the background fills the top
    <section id="home" aria-labelledby="home-title" className="relative -mt-16 overflow-hidden">
      {/* Background: blueprint grid, glow, giant outlined word */}
      <div
        className="bg-line-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,black,transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-[38%] size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-strong/25 blur-[140px]"
        aria-hidden="true"
      />
      <p
        className="pointer-events-none text-transparent opacity-50 [-webkit-text-stroke:2px_var(--brand-strong)] absolute inset-x-0 top-24 select-none whitespace-nowrap text-center text-[clamp(3.75rem,15.5vw,15rem)] font-black uppercase leading-[0.85] tracking-tighter sm:top-28 lg:top-20 lg:text-[clamp(6rem,10vw,9.5rem)]"
        aria-hidden="true"
      >
        {hero.backgroundWord}
      </p>

      <Container className="relative grid gap-10 pb-12 pt-44 sm:pt-52 lg:min-h-svh lg:grid-cols-12 lg:items-end lg:gap-6 lg:pb-16 lg:pt-60">
        {/* Center: portrait (first on mobile) */}
        <Reveal delay={0.05} className="lg:order-2 lg:col-span-6 lg:self-stretch">
          <Portrait />
        </Reveal>

        {/* Left: greeting, name, role, intro, actions */}
        <Reveal delay={0.15} className="lg:order-1 lg:col-span-3 lg:pb-4">
          <p className="accent-word text-3xl sm:text-4xl">Hello, I&apos;m</p>
          <h1
            id="home-title"
            className="mt-2 text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-6xl lg:text-[3.4rem] xl:text-6xl"
          >
            {first}
            {rest.length > 0 && (
              <>
                <br />
                {rest.join(" ")}
              </>
            )}
          </h1>
          <p className="mt-5 font-mono text-sm font-medium uppercase tracking-wider text-brand">
            {site.role}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{site.intro}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-11 rounded-full px-5 hover:bg-brand-strong">
              <a href="#projects">
                See my work
                <ArrowRight data-icon="inline-end" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-11 rounded-full px-5">
              {/* Your résumé file: public/resume.pdf (set in data/site.ts) */}
              <a href={hero.resume} download>
                <Download data-icon="inline-start" />
                Resume
              </a>
            </Button>
          </div>

          <p className="mt-6 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            <Globe className="size-4 text-brand" aria-hidden="true" />
            {hero.availability}
          </p>
        </Reveal>

        {/* Right: tagline, stats, socials */}
        <Reveal delay={0.25} className="lg:order-3 lg:col-span-3 lg:pb-4">
          <div className="flex items-start gap-3 border-b border-border pb-6">
            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-brand-strong/50 bg-background/60 text-brand backdrop-blur">
              <Sparkle className="size-4" aria-hidden="true" />
            </span>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {hero.tagline}
            </p>
          </div>

          <dl className="grid grid-cols-3 gap-4 py-6 lg:grid-cols-1 lg:gap-0 lg:py-0">
            {hero.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-5 lg:border-b lg:border-border lg:py-5"
              >
                <dt className="font-mono text-[11px] uppercase leading-snug tracking-wider text-muted-foreground">
                  {stat.label}
                </dt>
                <dd className="order-first text-3xl font-bold tracking-tight text-brand sm:text-4xl lg:w-24">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <ul className="flex items-center gap-2 lg:pt-6" aria-label="Social links">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                  className="grid size-11 place-items-center rounded-full border border-border bg-background/60 text-muted-foreground backdrop-blur transition-colors hover:border-brand-strong hover:text-brand"
                >
                  <Icon className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>

      {/* Scrolling tech band */}
      <div className="relative border-y border-border bg-card/40 py-4" aria-label="Tech stack">
        <div className="flex w-max animate-marquee gap-10 motion-reduce:animate-none">
          {[...ticker, ...ticker].map((t, i) => (
            <span
              key={i}
              className="flex items-center gap-10 font-mono text-sm text-subtle"
              aria-hidden={i >= hero.technologies.length ? "true" : undefined}
            >
              {t}
              <span className="text-brand">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * The portrait, placed straight on the page: no frame or box. A soft cobalt
 * disc sits behind you, and the photo fades out at the sides and bottom so it
 * blends into the background.
 */
function Portrait() {
  // Fade the photo's edges into the page (sides and bottom)
  const fade =
    "linear-gradient(to right, transparent, black 14%, black 86%, transparent), linear-gradient(to bottom, black 72%, transparent)";

  return (
    <div className="relative mx-auto h-[26rem] w-full max-w-sm sm:h-[32rem] sm:max-w-md lg:h-full lg:min-h-[34rem] lg:max-w-none">
      {/* Soft disc and glow behind your head and shoulders */}
      <div
        className="pointer-events-none absolute bottom-[20%] left-1/2 aspect-square w-[78%] -translate-x-1/2 rounded-full bg-gradient-to-b from-brand-strong/35 via-brand-strong/10 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[45%] left-1/2 size-56 -translate-x-1/2 rounded-full bg-brand/25 blur-[90px]"
        aria-hidden="true"
      />

      {/* Photo, or a placeholder until one is set in data/site.ts */}
      {site.photo ? (
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ maskImage: fade, WebkitMaskImage: fade, maskComposite: "intersect", WebkitMaskComposite: "source-in" }}
        >
          <Image
            src={site.photo}
            alt={`Portrait of ${site.name}`}
            fill
            fetchPriority="high"
            sizes="(min-width: 1024px) 55vw, (min-width: 640px) 36rem, 100vw"
            // A cut-out PNG sits on the page; a normal photo (JPG) fills the space
            className={site.photo.toLowerCase().endsWith(".png") ? "object-contain object-bottom" : "object-cover object-top"}
            // Enlarge from the bottom edge, set by photoZoom in data/site.ts
            style={{ transform: `scale(${site.photoZoom})`, transformOrigin: "bottom" }}
          />
        </div>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
          <span className="grid size-16 place-items-center rounded-full border border-dashed border-brand-strong/50 text-brand">
            <User className="size-7" aria-hidden="true" />
          </span>
          <p className="text-sm font-medium">Your photo</p>
          <p className="max-w-[16rem] text-xs text-subtle">
            Portrait with a transparent background (PNG) looks best
          </p>
        </div>
      )}
    </div>
  );
}

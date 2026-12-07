import { cn } from "@/lib/utils";

/** Centered page-width wrapper with responsive side padding. */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}

/** A page section with a top hairline and consistent vertical spacing. */
export function Section({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("scroll-mt-16 border-t border-border py-20 md:py-28", className)}
    >
      <Container>{children}</Container>
    </section>
  );
}

/** "// 01  SECTION TITLE  ————————  [action]" heading row. */
export function SectionHeading({
  id,
  index,
  title,
  description,
  action,
}: {
  id: string;
  index: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-10 md:mb-14">
      <div className="flex items-center gap-4">
        <span className="font-mono text-sm text-brand" aria-hidden="true">
          {`// ${index}`}
        </span>
        <h2
          id={`${id}-title`}
          className="text-2xl font-semibold uppercase tracking-tight sm:text-3xl"
        >
          {title}
        </h2>
        <span className="hidden h-px flex-1 bg-border sm:block" aria-hidden="true" />
        {action}
      </div>
      {description && (
        <p className="mt-3 max-w-2xl text-muted-foreground">{description}</p>
      )}
    </div>
  );
}

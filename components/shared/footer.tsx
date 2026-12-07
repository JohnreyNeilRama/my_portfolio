import { ArrowUp } from "lucide-react";
import { Container } from "@/components/shared/section";
import { site } from "@/data/site";

// The year is worked out at build time and cached (Next.js 16 requires this
// for values like the current date). Each new deploy refreshes it.
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
        <p>
          © <CopyrightYear /> {site.name}
        </p>
        <p className="font-mono text-xs text-subtle">
          Built with Next.js · Tailwind CSS · Deployed on Vercel
        </p>
        <a
          href="#home"
          className="group inline-flex items-center gap-2 rounded-md transition-colors hover:text-foreground"
        >
          Back to top
          <ArrowUp className="size-4 text-brand transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
        </a>
      </Container>
    </footer>
  );
}

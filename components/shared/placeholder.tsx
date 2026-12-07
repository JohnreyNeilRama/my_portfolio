import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Dashed box that marks where real content will go.
 * Replace each <Placeholder> with your content later.
 */
export function Placeholder({
  label,
  icon: Icon,
  className,
}: {
  label: string;
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-card/40 p-4 text-center text-sm text-subtle",
        className,
      )}
    >
      {Icon && <Icon className="size-5 text-brand/70" aria-hidden="true" />}
      <span>{label}</span>
    </div>
  );
}

/** Small dashed pill for empty tags and skill chips. */
export function PlaceholderChip({ label = "Add item" }: { label?: string }) {
  return (
    <span className="inline-flex items-center rounded-md border border-dashed border-border px-2.5 py-1 font-mono text-xs text-subtle">
      {label}
    </span>
  );
}

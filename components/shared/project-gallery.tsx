"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Project screenshots inside a card. One image shows at a time; with more than
 * one, small arrows (on hover) and dots let visitors flip through them.
 */
export function ProjectGallery({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState(0);
  const count = images.length;
  const go = (next: number) => setIndex((next + count) % count);

  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-background">
      {images.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={`${title} screenshot ${i + 1} of ${count}`}
          fill
          sizes="(min-width: 1024px) 24rem, (min-width: 768px) 50vw, 100vw"
          aria-hidden={i !== index}
          className={cn(
            "object-cover object-left-top transition-[opacity,transform] duration-500 group-hover:scale-[1.03]",
            i === index ? "opacity-100" : "opacity-0",
          )}
        />
      ))}

      {count > 1 && (
        <>
          {/* Soft shade so the dots stay visible on light screenshots */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/40 to-transparent"
            aria-hidden="true"
          />

          {[
            { label: "Previous screenshot", step: -1, icon: ChevronLeft, side: "left-2" },
            { label: "Next screenshot", step: 1, icon: ChevronRight, side: "right-2" },
          ].map(({ label, step, icon: Icon, side }) => (
            <button
              key={label}
              type="button"
              onClick={() => go(index + step)}
              aria-label={label}
              className={cn(
                "absolute top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full bg-background/80 text-foreground opacity-0 shadow-sm backdrop-blur transition-opacity hover:bg-background focus-visible:opacity-100 group-hover:opacity-100",
                side,
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
            </button>
          ))}

          <div className="absolute inset-x-0 bottom-2.5 flex justify-center gap-1.5">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show screenshot ${i + 1} of ${count}`}
                aria-current={i === index}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  i === index ? "w-5 bg-white" : "w-1.5 bg-white/60 hover:bg-white/90",
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

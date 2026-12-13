import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={cn(
              "rounded-2xl border bg-white transition-all",
              isOpen
                ? "border-[#F43F5E]/40 shadow-md"
                : "border-zinc-200 shadow-xs hover:border-zinc-300",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left"
            >
              <span className="font-display text-base font-semibold text-[#18181B] sm:text-lg">
                {item.q}
              </span>
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full border transition-colors",
                  isOpen
                    ? "border-[#F43F5E]/30 bg-[#F43F5E]/10 text-[#F43F5E]"
                    : "border-zinc-200 bg-zinc-50 text-[#52525B]",
                )}
              >
                <ChevronDown
                  className={cn("size-4 transition-transform duration-200", isOpen && "rotate-180")}
                  aria-hidden="true"
                />
              </span>
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${i}`}
                className="border-t border-zinc-100 px-5 pt-3.5 pb-5 text-sm leading-relaxed text-[#52525B] sm:text-base"
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = true,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={cn(center ? "mx-auto max-w-2xl text-center" : "max-w-2xl", className)}>
      {eyebrow && (
        <p className="inline-flex items-center rounded-full border border-[#F43F5E]/20 bg-[#F43F5E]/8 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#E11D48]">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3.5 font-display text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-base leading-relaxed text-[#52525B] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import { rewriteAttendantUrl, useAttendant } from "@/lib/attendant";
import { cn } from "@/lib/utils";

interface Props {
  href?: string;
  keyword?: string;
  label: string;
  variant?: "primary" | "slate" | "secondary" | "whatsapp" | "ghost" | "dark-ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 will-change-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants = {
  primary:
    "bg-[#F43F5E] text-white shadow-sm hover:bg-[#E11D48] hover:shadow-glow",
  slate:
    "bg-[#18181B] text-white shadow-sm hover:bg-[#27272A]",
  secondary:
    "bg-white text-[#18181B] border border-zinc-200 shadow-xs hover:bg-zinc-50 hover:border-zinc-300",
  whatsapp:
    "bg-[#16A34A] text-white shadow-sm hover:bg-[#15803D]",
  ghost:
    "text-[#18181B] border border-zinc-200 bg-zinc-50/70 hover:bg-zinc-100",
  "dark-ghost":
    "text-white border border-white/20 bg-white/10 hover:bg-white/15",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm sm:text-base",
  lg: "px-6 py-3.5 text-base",
};

export function WhatsAppButton({
  href,
  keyword = "UTM Play",
  label,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: Props) {
  const attendant = useAttendant();
  const resolvedHref = rewriteAttendantUrl(href ?? whatsappUrl(keyword), attendant, undefined, keyword);
  return (
    <a
      href={resolvedHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${label} via WhatsApp`}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      <WhatsAppIcon className="size-4.5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}

import { Check, Sparkles } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  monthlyNote: string;
  period: string;
  keyword: string;
  featured?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "35.000+ Canais ao vivo",
  "Filmes e Séries atualizados",
  "Qualidade 4K, Full HD, HD e SD",
  "Futebol, Esportes e PPV ao vivo",
  "Desenhos e programação infantil",
  "Categoria Adulto (+18) com senha",
  "Áudio Dublado e Legendado",
  "Servidores H265 sem travamentos",
  "Compatível M3U, MAG, HLS, MPEGTS, RTMP",
  "Ativação rápida por código no WhatsApp",
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: "R$35",
    monthlyNote: "Flexibilidade mês a mês",
    period: "1 mês de acesso completo",
    keyword: "Plano Mensal UTM Play",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "R$90",
    monthlyNote: "Equivalente a R$30/mês",
    period: "3 meses de acesso completo",
    keyword: "Plano Trimestral UTM Play",
  },
  {
    id: "semestral",
    name: "Semestral",
    price: "R$170",
    monthlyNote: "Equivalente a R$28,33/mês",
    period: "6 meses de acesso completo",
    keyword: "Plano Semestral UTM Play",
  },
  {
    id: "anual",
    name: "Anual",
    price: "R$280",
    monthlyNote: "Equivalente a R$23,33/mês",
    period: "12 meses de acesso completo",
    keyword: "Plano Anual UTM Play",
    featured: true,
    badge: "Melhor Custo-Benefício",
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  const dark = Boolean(plan.featured);

  return (
    <article
      className={cn(
        "relative flex flex-col rounded-2xl p-6 sm:p-7 border transition-all duration-300 hover:-translate-y-1",
        dark
          ? "bg-[#18181B] text-white border-[#18181B] shadow-2xl ring-2 ring-[#F43F5E]/40"
          : "bg-white text-[#18181B] border-zinc-200 shadow-sm hover:border-zinc-300 hover:shadow-md",
      )}
    >
      {plan.badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[#F43F5E] px-3.5 py-1 text-xs font-bold text-white shadow-md">
          <Sparkles className="size-3" aria-hidden="true" />
          {plan.badge}
        </span>
      )}

      <header className={cn("pb-5 border-b", dark ? "border-zinc-800" : "border-zinc-100")}>
        <p
          className={cn(
            "text-xs font-semibold uppercase tracking-wider",
            dark ? "text-[#FB7185]" : "text-[#4F46E5]",
          )}
        >
          UTM Play {plan.name}
        </p>
        <div className="mt-3 flex items-baseline gap-1.5">
          <span
            className={cn(
              "font-display text-4xl font-bold tracking-tight sm:text-5xl",
              dark ? "text-white" : "text-[#18181B]",
            )}
          >
            {plan.price}
          </span>
        </div>
        <p className={cn("mt-1.5 text-sm font-medium", dark ? "text-zinc-300" : "text-[#52525B]")}>
          {plan.period}
        </p>
        <p className={cn("mt-0.5 text-xs", dark ? "text-zinc-400" : "text-zinc-500")}>
          {plan.monthlyNote}
        </p>
      </header>

      <ul className="mt-5 flex-1 space-y-2.5 text-sm">
        {PLAN_FEATURES.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <span
              className={cn(
                "mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full",
                dark ? "bg-[#F43F5E]/20 text-[#FB7185]" : "bg-[#F43F5E]/10 text-[#F43F5E]",
              )}
            >
              <Check className="size-3 stroke-[2.5]" aria-hidden="true" />
            </span>
            <span className={cn("leading-snug", dark ? "text-zinc-200" : "text-[#52525B]")}>
              {f}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col gap-2.5">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Assinar Agora"
          variant={dark ? "primary" : "slate"}
          className="w-full"
        />
        <WhatsAppButton
          keyword={`Teste Grátis ${plan.name} UTM Play`}
          label="Fazer Teste Grátis"
          variant={dark ? "dark-ghost" : "ghost"}
          size="sm"
          className="w-full"
        />
      </div>
    </article>
  );
}

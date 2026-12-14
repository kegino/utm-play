import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/planos", label: "Planos" },
  { to: "/beneficios", label: "Benefícios" },
  { to: "/como-funciona", label: "Como Funciona" },
  { to: "/teste", label: "Teste Grátis" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 backdrop-blur-md">
      <div className="container-page flex h-17 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 font-display text-xl font-bold text-[#18181B]"
          aria-label="UTM Play — Página inicial"
        >
          <span className="inline-flex size-9 items-center justify-center overflow-hidden rounded-xl border border-[#F43F5E]/30 bg-[#F43F5E]/10 shadow-xs">
            <img
              src="/logo.webp"
              alt="Logo UTM Play"
              title="UTM Play"
              width={36}
              height={36}
              decoding="async"
              className="size-9 rounded-xl object-cover transition-transform duration-200 hover:scale-105 drop-shadow-sm"
            />
          </span>
          <span className="tracking-tight">
            UTM <span className="text-[#F43F5E]">Play</span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#52525B] transition-colors hover:bg-zinc-100 hover:text-[#18181B]"
              activeProps={{
                className: "bg-zinc-100 text-[#18181B] font-semibold",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura UTM Play"
            label="Assinar Agora"
            variant="slate"
            size="sm"
          />
        </div>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="lg:hidden inline-flex size-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-[#18181B] hover:bg-zinc-100"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-zinc-200 bg-white">
          <nav aria-label="Menu móvel" className="container-page py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#52525B] hover:bg-zinc-100 hover:text-[#18181B]"
                activeProps={{ className: "bg-zinc-100 text-[#18181B] font-semibold" }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 pt-3 border-t border-zinc-200">
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura UTM Play"
                label="Assinar Agora"
                variant="slate"
                className="w-full"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

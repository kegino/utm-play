import { Star, ShieldCheck, KeyRound, Tv } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-zinc-200 bg-[#FAFAFA] studio-grid-bg">
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#F43F5E]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#4F46E5]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 6 columns — Editorial AIDA Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F43F5E]/25 bg-[#F43F5E]/10 px-3.5 py-1.5 text-xs font-semibold text-[#E11D48]">
              <span className="size-2 rounded-full bg-[#F43F5E] animate-pulse" aria-hidden="true" />
              Ativação rápida no UTM Play • Suporte oficial no WhatsApp
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#18181B] sm:text-5xl xl:text-6xl">
              UTM Play em 4K:{" "}
              <span className="text-[#F43F5E]">ative por código</span> e assista
              sem travamentos
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#52525B] sm:text-lg">
              Mais de <strong className="font-semibold text-[#18181B]">35.000 canais ao vivo</strong>,
              filmes, séries e futebol em 4K/Full HD com servidores H265. Entrada
              simplificada com código de servidor (incluindo{" "}
              <code className="rounded bg-zinc-200/80 px-1.5 py-0.5 font-mono text-sm font-semibold text-[#18181B]">
                newsttr
              </code>
              ) e planos a partir de{" "}
              <strong className="font-semibold text-[#18181B]">R$35</strong>.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppButton
                keyword="Teste Grátis UTM Play 4K"
                label="Fazer Teste Grátis"
                variant="whatsapp"
                size="lg"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura UTM Play"
                label="Assinar Agora"
                variant="primary"
                size="lg"
              />
            </div>

            {/* Social proof & quick specs */}
            <div className="mt-8 flex flex-col gap-4 border-t border-zinc-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-1" aria-label="Avaliação 4,9 de 5 estrelas">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="size-4.5 fill-[#F59E0B] text-[#F59E0B]"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-1.5 text-sm font-bold text-[#18181B]">4,9/5</span>
                </div>
                <p className="mt-1 text-xs font-medium text-[#52525B]">
                  Mais de <strong className="text-[#18181B]">6.900 ativações</strong> realizadas no UTM Play
                </p>
              </div>

              <div className="flex flex-wrap gap-2 text-xs font-medium text-[#52525B]">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5">
                  <KeyRound className="size-3.5 text-[#4F46E5]" aria-hidden="true" />
                  Código + Login
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5">
                  <ShieldCheck className="size-3.5 text-[#16A34A]" aria-hidden="true" />
                  Sem cartão no teste
                </span>
              </div>
            </div>
          </div>

          {/* Right 6 columns — Bright Framed 16:9 Studio Visual */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white p-2 shadow-2xl">
                <div className="relative aspect-video overflow-hidden rounded-2xl bg-zinc-900">
                  <img
                    src={heroBg}
                    alt="UTM Play rodando em Smart TV 4K com catálogo de canais ao vivo, filmes, séries e esportes"
                    title="UTM Play — Streaming IPTV 4K com ativação rápida"
                    width={1920}
                    height={1080}
                    decoding="async"
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Sleek floating Midnight Slate info badge */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 sm:right-6">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-800 bg-[#18181B] px-5 py-3.5 text-white shadow-xl">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#F43F5E] text-white">
                      <Tv className="size-4" aria-hidden="true" />
                    </span>
                    <p className="text-xs font-semibold tracking-tight sm:text-sm">
                      UTM Play <span className="mx-1.5 text-zinc-500">•</span> 35.000+ Canais 4K{" "}
                      <span className="mx-1.5 text-zinc-500">•</span> Código + Login Rápido
                    </p>
                  </div>
                  <span className="rounded-full bg-[#4F46E5] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                    H265 Online
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

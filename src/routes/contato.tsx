import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Clock, Shield } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WHATSAPP_DISPLAY, WHATSAPP_PHONE } from "@/lib/whatsapp";

const TITLE = "Contato UTM Play — Suporte Oficial e Ativação no WhatsApp";
const DESCRIPTION =
  "Fale com o atendimento humano do UTM Play pelo WhatsApp oficial. Suporte diário para código de ativação (newsttr), teste grátis 4K, assinatura e renovação.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/contato`,
          mainEntity: {
            "@type": "Organization",
            name: "UTM Play",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: `+${WHATSAPP_PHONE}`,
              contactType: "customer support",
              availableLanguage: ["Portuguese"],
              areaServed: "BR",
            },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Contato", item: `${SITE_URL}/contato` },
          ],
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="bg-[#FAFAFA]">
      <div className="container-page pt-10 pb-6">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Atendimento Oficial"
          title={
            <>
              Fale com a equipe <span className="text-[#F43F5E]">UTM Play</span>
            </>
          }
          description="Suporte humano no WhatsApp todos os dias, sem robôs e sem filas. Escolha o motivo do contato abaixo para abrir o chat."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              t: "Teste Grátis & Assinatura",
              d: "Solicite seu teste grátis 4K ou ative seu plano Mensal, Trimestral, Semestral ou Anual em minutos.",
              k: "Assinatura e Teste UTM Play",
            },
            {
              icon: Clock,
              t: "Renovação de Acesso",
              d: "Perto do vencimento? Renove rapidamente mantendo sua lista, categorias e canais favoritos intactos.",
              k: "Renovação UTM Play",
            },
            {
              icon: Shield,
              t: "Código & Suporte Técnico",
              d: "Precisa do código de servidor (como newsttr) ou ajuda para configurar Smart TV, TV Box ou celular?",
              k: "Suporte Código UTM Play",
            },
          ].map(({ icon: Icon, t, d, k }) => (
            <article
              key={t}
              className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-7 shadow-xs"
            >
              <div className="grid size-11 place-items-center rounded-xl bg-[#F43F5E]/10 text-[#F43F5E]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#18181B]">{t}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#52525B]">{d}</p>
              <div className="mt-6">
                <WhatsAppButton keyword={k} label="Abrir WhatsApp" variant="whatsapp" size="sm" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-[#18181B] p-10 text-center text-white shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FB7185]">
            Canal Oficial UTM Play • Todos os dias
          </p>
          <p className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
            WhatsApp: {WHATSAPP_DISPLAY}
          </p>
          <div className="mt-6">
            <WhatsAppButton keyword="Atendimento UTM Play" label="Iniciar Conversa" variant="whatsapp" />
          </div>
        </div>
      </section>
    </div>
  );
}

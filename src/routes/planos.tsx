import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const TITLE = "Planos UTM Play — Preços a partir de R$35/mês em 4K";
const DESCRIPTION =
  "Confira os planos UTM Play: Mensal R$35, Trimestral R$90, Semestral R$170 e Anual R$280. 35.000+ canais, filmes, séries e esportes em 4K com ativação rápida.";

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Planos UTM Play",
          url: `${SITE_URL}/planos`,
          itemListElement: PLANS.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `UTM Play ${p.name}`,
            price: p.price.replace(/[^\d]/g, ""),
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="bg-[#FAFAFA]">
      <div className="container-page pt-10 pb-6">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Planos UTM Play"
          title={
            <>
              Preços transparentes e{" "}
              <span className="text-[#F43F5E]">liberação imediata</span>
            </>
          }
          description="Todos os ciclos liberam os mesmos 35.000+ canais ao vivo, filmes, séries e esportes em 4K. Sem fidelidade e sem cobrança automática."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
          {PLANS.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>

        {/* Highlights strip */}
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Pagamento protegido",
              desc: "Pix instantâneo, cartão ou boleto via checkout oficial com confirmação rápida.",
            },
            {
              icon: Sparkles,
              title: "Mesma qualidade em todos os planos",
              desc: "Servidores H265, 4K, Full HD, HD, SD e suporte completo para código de ativação.",
            },
            {
              icon: CheckCircle2,
              title: "Renovação sem surpresas",
              desc: "Você decide quando renovar pelo WhatsApp, mantendo seus favoritos e categorias.",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs">
              <Icon className="size-5 text-[#F43F5E]" aria-hidden="true" />
              <h2 className="mt-3 font-display text-base font-bold text-[#18181B]">{title}</h2>
              <p className="mt-1.5 text-sm text-[#52525B]">{desc}</p>
            </div>
          ))}
        </div>

        {/* Midnight Slate assistance banner */}
        <div className="mt-14 rounded-3xl bg-[#18181B] p-8 text-center text-white shadow-xl sm:p-12">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Quer ajuda para escolher ou testar o UTM Play antes?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-300 sm:text-base">
            Chame nossa equipe no WhatsApp para solicitar seu teste grátis 4K ou tirar dúvidas sobre
            telas extras e ativação por código.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Dúvidas sobre Planos UTM Play"
              label="Falar com Atendente"
              variant="whatsapp"
            />
            <WhatsAppButton
              keyword="Teste Grátis UTM Play 4K"
              label="Pedir Teste Grátis"
              variant="primary"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

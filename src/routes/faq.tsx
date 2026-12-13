import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FULL_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const TITLE = "FAQ UTM Play — Perguntas Frequentes sobre Código, Planos e 4K";
const DESCRIPTION =
  "Tire todas as suas dúvidas sobre o UTM Play: ativação por código (newsttr), Smart TV, TV Box, teste grátis 4K, pagamentos, telas extras e suporte oficial.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/faq" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FULL_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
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
            { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_URL}/faq` },
          ],
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <div className="bg-[#FAFAFA]">
      <div className="container-page pt-10 pb-6">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "FAQ" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Central de Ajuda"
          title={
            <>
              Perguntas frequentes sobre o{" "}
              <span className="text-[#F43F5E]">UTM Play</span>
            </>
          }
          description="Respostas claras sobre ativação por código, compatibilidade, internet recomendada e planos. Se preferir, chame nossa equipe no WhatsApp."
        />

        <div className="mt-12">
          <FaqAccordion items={FULL_FAQ} />
        </div>

        <div className="mt-12 text-center">
          <WhatsAppButton
            keyword="Dúvidas UTM Play"
            label="Tirar Dúvida no WhatsApp"
            variant="whatsapp"
            size="lg"
          />
        </div>
      </section>
    </div>
  );
}

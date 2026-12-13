import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, KeyRound } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Teste Grátis UTM Play 4K — Solicite Agora pelo WhatsApp";
const DESCRIPTION =
  "Solicite seu teste grátis do UTM Play em 4K pelo WhatsApp. Liberação em minutos com código de ativação, 35.000+ canais, filmes, séries e esportes sem cartão.";

const INCLUDES = [
  "Liberação rápida do acesso sem cartão de crédito",
  "Ativação assistida por código (incluindo newsttr) ou lista M3U",
  "Mais de 35.000 canais ao vivo em 4K, Full HD, HD e SD",
  "Catálogo completo de filmes, séries, desenhos e esportes",
  "Compatível com Smart TV, TV Box, Fire Stick, Android e iPhone",
  "Atendimento humano real pelo WhatsApp durante todo o teste",
];

export const Route = createFileRoute("/teste")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Teste Grátis", item: `${SITE_URL}/teste` },
          ],
        }),
      },
    ],
  }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="bg-[#FAFAFA]">
      <div className="container-page pt-10 pb-6">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>

      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Teste Grátis UTM Play 4K"
              title={
                <>
                  Experimente o UTM Play{" "}
                  <span className="text-[#F43F5E]">antes de assinar</span>
                </>
              }
              description="Teste a fluidez dos servidores H265 diretamente na sua Smart TV, TV Box ou celular. Zero custo, zero compromisso."
              center={false}
            />

            <ul className="mt-7 space-y-3">
              {INCLUDES.map((i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[#52525B] sm:text-base">
                  <CheckCircle2
                    className="mt-0.5 size-5 shrink-0 text-[#16A34A]"
                    aria-hidden="true"
                  />
                  <span>{i}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                keyword="Teste Grátis UTM Play 4K"
                label="Solicitar Teste Grátis"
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
          </div>

          <aside className="lg:col-span-5 rounded-3xl bg-[#18181B] p-8 text-white shadow-2xl sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#FB7185]">
              <KeyRound className="size-3.5" aria-hidden="true" />
              Liberação simplificada
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
              3 passos para começar agora
            </h2>
            <ol className="mt-6 space-y-5 text-sm text-zinc-300">
              <li className="flex gap-3.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#F43F5E] font-display text-xs font-bold text-white">
                  1
                </span>
                <span>
                  Clique em <strong className="text-white">Solicitar Teste Grátis</strong> para
                  abrir o WhatsApp oficial com a mensagem pronta.
                </span>
              </li>
              <li className="flex gap-3.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#F43F5E] font-display text-xs font-bold text-white">
                  2
                </span>
                <span>
                  Informe seu aparelho (Smart TV, TV Box, Fire Stick ou celular) e receba o código
                  de servidor e login temporário.
                </span>
              </li>
              <li className="flex gap-3.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#F43F5E] font-display text-xs font-bold text-white">
                  3
                </span>
                <span>
                  Abra o UTM Play, valide os canais em 4K e, se aprovar, ative seu plano definitivo
                  sem reinstalar nada.
                </span>
              </li>
            </ol>
          </aside>
        </div>
      </section>
    </div>
  );
}

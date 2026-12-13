import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Como Funciona o UTM Play — Ativação por Código em Minutos";
const DESCRIPTION =
  "Passo a passo para ativar o UTM Play na Smart TV, TV Box, Fire Stick ou celular: instale o app, insira o código do servidor (newsttr) e assista em 4K.";

const STEPS = [
  {
    n: "01",
    t: "Escolha teste grátis ou plano",
    d: "Você pode começar solicitando o teste gratuito pelo WhatsApp ou contratar diretamente um dos planos (Mensal, Trimestral, Semestral ou Anual).",
  },
  {
    n: "02",
    t: "Informe o aparelho que vai usar",
    d: "Avise nossa equipe se você vai assistir em Smart TV Samsung, LG, Android TV, Roku, TV Box, Fire Stick, celular Android ou iPhone.",
  },
  {
    n: "03",
    t: "Instale o aplicativo compatível",
    d: "Enviamos o nome exato e as instruções para baixar o app na loja do seu dispositivo em menos de dois minutos.",
  },
  {
    n: "04",
    t: "Insira o código UTM Play + login",
    d: "Digite o código do servidor informado pelo atendimento (como o código newsttr) junto com seu usuário e senha ativos — ou utilize a lista M3U.",
  },
  {
    n: "05",
    t: "Sincronize os 35.000+ canais",
    d: "Em instantes a grade completa de TV ao vivo, filmes, séries, desenhos e esportes em 4K/Full HD aparece organizada por categorias.",
  },
  {
    n: "06",
    t: "Conte com suporte contínuo",
    d: "Precisa otimizar o decodificador H265, trocar de aparelho ou renovar seu ciclo? Nosso WhatsApp atende todos os dias.",
  },
];

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/como-funciona" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Como ativar o UTM Play por código",
          step: STEPS.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.t,
            text: s.d,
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
            {
              "@type": "ListItem",
              position: 2,
              name: "Como Funciona",
              item: `${SITE_URL}/como-funciona`,
            },
          ],
        }),
      },
    ],
  }),
  component: ComoFunciona,
});

function ComoFunciona() {
  return (
    <div className="bg-[#FAFAFA]">
      <div className="container-page pt-10 pb-6">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Passo a Passo Oficial"
          title={
            <>
              Como ativar o <span className="text-[#F43F5E]">UTM Play</span> em minutos
            </>
          }
          description="Seis etapas objetivas com acompanhamento humano pelo WhatsApp — ideal mesmo para quem nunca configurou IPTV antes."
        />

        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <li
              key={s.n}
              className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-xs transition-all hover:border-zinc-300 hover:shadow-md"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-[#F43F5E] font-display text-base font-bold text-white shadow-sm">
                {s.n}
              </span>
              <h2 className="mt-4 font-display text-xl font-bold text-[#18181B]">{s.t}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">{s.d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            keyword="Como Ativar UTM Play"
            label="Ativar Agora pelo WhatsApp"
            variant="whatsapp"
            size="lg"
          />
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura UTM Play"
            label="Ir para Planos"
            variant="slate"
            size="lg"
          />
        </div>
      </section>
    </div>
  );
}

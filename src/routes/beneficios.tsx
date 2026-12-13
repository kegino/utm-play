import { createFileRoute } from "@tanstack/react-router";
import {
  Zap,
  ShieldCheck,
  Tv,
  Film,
  Trophy,
  Headphones,
  KeyRound,
  MonitorSmartphone,
  Globe,
  Sparkles,
} from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Benefícios do UTM Play — 35.000+ Canais em 4K e Ativação por Código";
const DESCRIPTION =
  "Veja por que o UTM Play se destaca: servidores H265 sem travamentos, ativação rápida por código (newsttr), 35.000+ canais, VOD atualizado e suporte humano no WhatsApp.";

const BENEFITS = [
  {
    icon: KeyRound,
    t: "Ativação rápida por código",
    d: "Entre no app usando código de servidor (incluindo suporte para newsttr) e credenciais curtas — ideal para Smart TV e TV Box.",
  },
  {
    icon: Zap,
    t: "Servidores H265 sem travar",
    d: "Compressão HEVC de alta eficiência entrega imagem nítida com menos consumo de banda, mantendo estabilidade em horários de pico.",
  },
  {
    icon: Tv,
    t: "35.000+ canais ao vivo",
    d: "Grade completa de canais abertos, fechados, jornalismo, documentários, variedades e programação regional atualizada diariamente.",
  },
  {
    icon: Film,
    t: "Filmes e séries sob demanda",
    d: "Milhares de títulos VOD em 4K e Full HD com opções dubladas e legendadas, além de atualizações constantes de lançamentos.",
  },
  {
    icon: Trophy,
    t: "Futebol, esportes e PPV",
    d: "Acompanhe Brasileirão, Libertadores, Champions League, UFC, Fórmula 1, NBA e eventos pay-per-view em canais dedicados.",
  },
  {
    icon: MonitorSmartphone,
    t: "Multiplataforma de verdade",
    d: "Compatível com Smart TV Samsung, LG, Android TV, Roku, TV Box Android, Fire Stick, celulares Android, iPhone, PC e MAG.",
  },
  {
    icon: Globe,
    t: "M3U, MAG, HLS, MPEGTS e RTMP",
    d: "Suporte completo aos principais protocolos de streaming do mercado para quem prefere personalizar o player favorito.",
  },
  {
    icon: ShieldCheck,
    t: "Ambiente seguro e sem fidelidade",
    d: "Checkout protegido via Pix, cartão ou boleto e controle total sobre a renovação, sem surpresas na fatura.",
  },
  {
    icon: Headphones,
    t: "Suporte humano todos os dias",
    d: "Atendimento ágil no WhatsApp para ajudar na instalação, configuração do código UTM Play e otimização da imagem 4K.",
  },
];

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Benefícios", item: `${SITE_URL}/beneficios` },
          ],
        }),
      },
    ],
  }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="bg-[#FAFAFA]">
      <div className="container-page pt-10 pb-6">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Benefícios UTM Play"
          title={
            <>
              Engenharia pensada para{" "}
              <span className="text-[#F43F5E]">assistir sem dor de cabeça</span>
            </>
          }
          description="Mais do que uma lista gigante de canais: unimos praticidade de código, servidores H265 estáveis e atendimento humano diário."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, t, d }) => (
            <article
              key={t}
              className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-zinc-300 hover:shadow-md"
            >
              <div className="grid size-11 place-items-center rounded-xl bg-[#F43F5E]/10 text-[#F43F5E]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#18181B]">{t}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">{d}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-[#18181B] p-10 text-center text-white shadow-xl sm:p-14">
          <Sparkles className="mx-auto size-8 text-[#F43F5E]" aria-hidden="true" />
          <h2 className="mt-4 font-display text-3xl font-bold text-white">
            Comprove o desempenho do UTM Play na sua tela
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-300 sm:text-base">
            Solicite seu teste grátis em 4K pelo WhatsApp sem cartão de crédito e avalie todos os
            benefícios em tempo real.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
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
      </section>
    </div>
  );
}

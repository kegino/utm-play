import { createFileRoute, Link } from "@tanstack/react-router";
import {
  KeyRound,
  Film,
  Zap,
  MonitorSmartphone,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Clock,
} from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "UTM Play — IPTV 4K com Ativação Rápida por Código e 35.000+ Canais";
const DESCRIPTION =
  "UTM Play: assista a mais de 35.000 canais ao vivo, filmes, séries e futebol em 4K sem travamentos. Ativação rápida por código (incluindo newsttr) e teste grátis pelo WhatsApp.";

const SPOTLIGHT_FEATURES = [
  {
    icon: KeyRound,
    title: "Ativação por Código Simplificada",
    desc: "Configure em segundos digitando apenas o código do servidor (como newsttr com suporte assistido) + login, sem precisar copiar links longos no controle remoto.",
    accent: "text-[#F43F5E] bg-[#F43F5E]/10",
  },
  {
    icon: Film,
    title: "Catálogo 4K + VOD Completo",
    desc: "Mais de 35.000 canais nacionais e internacionais, filmes em lançamento, séries dubladas e legendadas, desenhos infantis, esportes e categoria adulto (+18).",
    accent: "text-[#4F46E5] bg-[#4F46E5]/10",
  },
  {
    icon: Zap,
    title: "Estabilidade H265 sem Travamentos",
    desc: "Compressão moderna H265 (HEVC) com servidores dimensionados para horários de pico e clássicos ao vivo, compatível com M3U, MAG, HLS, MPEGTS e RTMP.",
    accent: "text-[#16A34A] bg-[#16A34A]/10",
  },
  {
    icon: MonitorSmartphone,
    title: "Compatível com Smart TV, Box e Mobile",
    desc: "Funciona com fluidez em Smart TV Samsung, LG, Android TV, Roku, TV Box Android, Amazon Fire Stick, celulares Android, iPhone e computadores.",
    accent: "text-[#18181B] bg-zinc-100",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Peça seu teste ou escolha o plano",
    desc: "Solicite o teste grátis 4K pelo WhatsApp ou escolha entre os planos Mensal, Trimestral, Semestral e Anual do UTM Play.",
  },
  {
    n: "02",
    title: "Receba o código e seus dados",
    desc: "Nossa equipe envia o guia do app para seu aparelho, o código do servidor (incluindo newsttr) e seu login ativo em minutos.",
  },
  {
    n: "03",
    title: "Conecte e assista em 4K",
    desc: "Digite o código no UTM Play, sincronize os 35.000+ canais e aproveite filmes, séries e futebol com suporte humano diário.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp",
    }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchPriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "UTM Play — Assinatura IPTV 4K",
          category: "Streaming IPTV",
          brand: { "@type": "Brand", name: "UTM Play" },
          description: DESCRIPTION,
          image: `${SITE_URL}/og-image.webp`,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            bestRating: "5",
            reviewCount: "6915",
          },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: "35",
            highPrice: "280",
            offerCount: PLANS.length,
            url: `${SITE_URL}/planos`,
            availability: "https://schema.org/InStock",
            offers: PLANS.map((p) => ({
              "@type": "Offer",
              name: `UTM Play ${p.name}`,
              price: p.price.replace(/[^\d]/g, ""),
              priceCurrency: "BRL",
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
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
          "@type": "ItemList",
          name: "Guias e tutoriais do Blog UTM Play",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />

      {/* Alternating 2-Column App Spotlight + 4 Crisp White Feature Cards */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <SectionHeading
                eyebrow="Por que escolher o UTM Play"
                title={
                  <>
                    Praticidade de código com{" "}
                    <span className="text-[#F43F5E]">estabilidade de estúdio</span>
                  </>
                }
                description="O UTM Play combina ativação descomplicada por código de servidor com uma infraestrutura H265 robusta para quem exige imagem limpa em 4K."
                center={false}
              />

              <div className="mt-7 rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs">
                <p className="text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
                  Suporte completo para código + login
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  Precisa ativar o código{" "}
                  <strong className="font-semibold text-[#18181B]">newsttr</strong> ou configurar
                  seu acesso em Smart TV Samsung, LG, TV Box ou celular? Nossa equipe orienta cada
                  clique ao vivo pelo WhatsApp.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[#18181B]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 shrink-0 text-[#16A34A]" aria-hidden="true" />
                    <span>Liberação rápida sem burocracia</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 shrink-0 text-[#16A34A]" aria-hidden="true" />
                    <span>Protocolos M3U, MAG, HLS, MPEGTS e RTMP</span>
                  </li>
                </ul>
                <div className="mt-5">
                  <Link
                    to="/beneficios"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F43F5E] hover:underline"
                  >
                    Explorar todos os benefícios <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
              {SPOTLIGHT_FEATURES.map(({ icon: Icon, title, desc, accent }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-md"
                >
                  <div className={`grid size-11 place-items-center rounded-xl ${accent}`}>
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#18181B]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B]">{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section — Clean White Cards + Dramatic High-Contrast Midnight Slate Anual Card */}
      <section id="planos" className="border-y border-zinc-200 bg-white py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Planos UTM Play"
            title="Escolha seu plano sem fidelidade"
            description="Todos os planos liberam o catálogo integral de 35.000+ canais, filmes, séries e esportes em 4K. Mude apenas o período para economizar mais."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
            {PLANS.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/planos"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#18181B] hover:text-[#F43F5E] transition-colors"
            >
              Comparar detalhes completos dos planos UTM Play{" "}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Horizontal 3-Step Activation Cards with Numbered Coral Circles */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Como ativar UTM Play"
            title="Do WhatsApp à tela 4K em 3 passos"
            description="Fluxo enxuto pensado para você configurar sua Smart TV, TV Box ou smartphone em poucos minutos."
          />

          <div className="relative mt-14 grid gap-6 md:grid-cols-3">
            {/* Horizontal connecting line on desktop */}
            <div
              className="pointer-events-none hidden md:block absolute top-11 left-[16%] right-[16%] h-0.5 bg-zinc-200"
              aria-hidden="true"
            />
            {STEPS.map((s) => (
              <div
                key={s.n}
                className="relative rounded-2xl border border-zinc-200 bg-white p-7 shadow-xs"
              >
                <div className="relative z-10 inline-flex size-12 items-center justify-center rounded-full bg-[#F43F5E] font-display text-lg font-bold text-white shadow-md">
                  {s.n}
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#18181B]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/como-funciona"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] hover:underline"
            >
              Ver tutorial detalhado de ativação <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Midnight Slate & Coral CTA Band */}
      <section className="py-10 sm:py-14">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-[#18181B] px-8 py-14 text-center text-white shadow-2xl sm:px-14 sm:py-18">
            <div
              className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-[#F43F5E]/30 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#4F46E5]/25 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#FB7185]">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Teste Grátis UTM Play 4K
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Valide a qualidade 4K antes de assinar
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
                Receba seu teste gratuito pelo WhatsApp oficial, experimente a ativação rápida por
                código no seu aparelho e comprove a estabilidade H265 sem compromisso.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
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
          </div>
        </div>
      </section>

      {/* Latest Guides from Blog UTM Play */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Central de Guias"
              title="Tutoriais oficiais do UTM Play"
              description="Aprenda a baixar, inserir o código do servidor e otimizar sua Smart TV ou TV Box."
              center={false}
            />
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F43F5E] hover:underline"
            >
              Ver todos os artigos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs transition-all hover:-translate-y-1 hover:border-zinc-300 hover:shadow-md"
              >
                <div className="aspect-video overflow-hidden bg-zinc-900">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    title={post.imageTitle}
                    width={1200}
                    height={675}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F43F5E]">
                    {post.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#18181B] group-hover:text-[#F43F5E] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm text-[#52525B]">
                    {post.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-zinc-500">
                    <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                    <span aria-hidden="true">•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3" aria-hidden="true" /> {post.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* High-Contrast Light FAQ Accordion */}
      <section className="border-t border-zinc-200 bg-white py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Dúvidas frequentes"
            title="Perguntas sobre o UTM Play"
            description="Respostas diretas sobre código de ativação, teste grátis, aparelhos compatíveis e assinatura."
          />
          <div className="mt-12">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-[#52525B]">
              Ainda tem alguma dúvida?{" "}
              <Link to="/faq" className="font-semibold text-[#F43F5E] hover:underline">
                Acesse o FAQ completo
              </Link>{" "}
              ou{" "}
              <Link to="/contato" className="font-semibold text-[#4F46E5] hover:underline">
                fale com o suporte
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

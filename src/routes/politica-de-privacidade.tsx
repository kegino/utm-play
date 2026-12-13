import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const TITLE = "Política de Privacidade — UTM Play";
const DESCRIPTION =
  "Política de Privacidade do UTM Play: transparência sobre coleta, uso e proteção dos seus dados pessoais em conformidade com a LGPD.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/politica-de-privacidade" }),
    scripts: [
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
              name: "Política de Privacidade",
              item: `${SITE_URL}/politica-de-privacidade`,
            },
          ],
        }),
      },
    ],
  }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return (
    <div className="bg-[#FAFAFA]">
      <div className="container-page pt-10 pb-6">
        <Breadcrumb
          items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]}
        />
      </div>

      <article className="container-page pb-20">
        <div className="mx-auto max-w-3xl rounded-3xl border border-zinc-200 bg-white p-7 shadow-xs sm:p-12">
          <h1 className="font-display text-3xl font-bold text-[#18181B] sm:text-5xl">
            Política de Privacidade
          </h1>
          <p className="mt-3 text-sm text-zinc-500">Última atualização: 10 de abril de 2026</p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#52525B] sm:text-base">
            <section>
              <h2 className="font-display text-xl font-bold text-[#18181B]">
                1. Informações coletadas
              </h2>
              <p className="mt-2">
                O UTM Play coleta apenas os dados estritamente necessários para prestar suporte e
                ativar sua assinatura: nome informado no contato, número de WhatsApp, e-mail
                (quando fornecido no checkout) e confirmação de pagamento emitida pelo gateway. Não
                armazenamos números de cartão de crédito em nossos servidores.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#18181B]">
                2. Finalidade do tratamento
              </h2>
              <p className="mt-2">
                Os dados são utilizados exclusivamente para liberação de teste grátis, ativação de
                planos, envio de código e orientações de instalação, renovações e suporte técnico.
                Nunca vendemos nem compartilhamos informações pessoais com terceiros para fins
                publicitários.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#18181B]">
                3. Cookies e métricas
              </h2>
              <p className="mt-2">
                Utilizamos cookies essenciais para o bom funcionamento das páginas e métricas
                agregadas de navegação para aprimorar a velocidade e a clareza dos nossos guias.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#18181B]">
                4. Seus direitos na LGPD
              </h2>
              <p className="mt-2">
                Conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar
                a confirmação, correção ou exclusão de seus dados de atendimento a qualquer momento
                por meio do nosso canal oficial no WhatsApp.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#18181B]">5. Contato</h2>
              <p className="mt-2">
                Dúvidas sobre esta Política de Privacidade podem ser enviadas diretamente pelo
                WhatsApp oficial do UTM Play: <strong className="text-[#18181B]">{WHATSAPP_DISPLAY}</strong>.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}

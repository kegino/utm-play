import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = "Termos de Uso — UTM Play";
const DESCRIPTION =
  "Termos de Uso do UTM Play: condições de acesso, ativação por código, regras de uso individual, pagamentos e suporte técnico.";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/termos-de-uso" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Termos de Uso", item: `${SITE_URL}/termos-de-uso` },
          ],
        }),
      },
    ],
  }),
  component: TermosPage,
});

function TermosPage() {
  return (
    <div className="bg-[#FAFAFA]">
      <div className="container-page pt-10 pb-6">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Termos de Uso" }]} />
      </div>

      <article className="container-page pb-20">
        <div className="mx-auto max-w-3xl rounded-3xl border border-zinc-200 bg-white p-7 shadow-xs sm:p-12">
          <h1 className="font-display text-3xl font-bold text-[#18181B] sm:text-5xl">
            Termos de Uso
          </h1>
          <p className="mt-3 text-sm text-zinc-500">Última atualização: 10 de abril de 2026</p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#52525B] sm:text-base">
            <section>
              <h2 className="font-display text-xl font-bold text-[#18181B]">1. Aceitação</h2>
              <p className="mt-2">
                Ao solicitar teste grátis ou contratar qualquer plano do UTM Play, você concorda com
                as regras descritas nestes Termos de Uso e em nossa Política de Privacidade.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#18181B]">
                2. Escopo do serviço
              </h2>
              <p className="mt-2">
                O UTM Play fornece credenciais de acesso e suporte de configuração por código de
                servidor ou lista M3U/HLS/MPEGTS/RTMP, válidos pelo prazo exato do plano contratado
                (mensal, trimestral, semestral ou anual).
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#18181B]">
                3. Uso individual das credenciais
              </h2>
              <p className="mt-2">
                Cada assinatura padrão contempla uma tela simultânea. O compartilhamento indevido de
                login fora da quantidade de pontos contratada pode causar desconexão automática para
                proteção da conta.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#18181B]">
                4. Pagamentos e renovação opcional
              </h2>
              <p className="mt-2">
                A liberação acontece logo após a confirmação do pagamento no checkout oficial. Não
                há renovação automática nem multa de cancelamento: você renova somente quando
                desejar.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#18181B]">
                5. Suporte e requisitos técnicos
              </h2>
              <p className="mt-2">
                O atendimento técnico ocorre pelo WhatsApp oficial todos os dias. Para desempenho
                ideal em 4K e Full HD, recomenda-se conexão de internet estável e aparelho
                compatível com decodificação H265.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#18181B]">6. Atualizações</h2>
              <p className="mt-2">
                Estes termos podem ser atualizados para refletir melhorias do serviço. A versão
                vigente permanece sempre disponível nesta página.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}

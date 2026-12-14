import { Link } from "@tanstack/react-router";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-zinc-200 bg-white">
      <div className="container-page py-16 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <Link to="/" className="inline-flex items-center gap-2.5 font-display text-xl font-bold text-[#18181B]">
            <img
              src="/logo.webp"
              alt="Logo UTM Play"
              title="UTM Play"
              width={36}
              height={36}
              loading="lazy"
              decoding="async"
              className="size-9 rounded-xl object-cover transition-transform duration-200 hover:scale-105 drop-shadow-sm"
            />
            <span>
              UTM <span className="text-[#F43F5E]">Play</span>
            </span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#52525B]">
            UTM Play entrega mais de 35.000 canais ao vivo, filmes, séries e esportes em 4K com
            servidores H265 e ativação rápida por código (incluindo suporte para{" "}
            <span className="font-semibold text-[#18181B]">newsttr</span>) pelo WhatsApp oficial.
          </p>
          <p className="mt-3 text-xs font-medium text-[#52525B]">
            Atendimento humano todos os dias: <strong className="text-[#18181B]">{WHATSAPP_DISPLAY}</strong>
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <WhatsAppButton keyword="UTM Play" label="Falar no WhatsApp" variant="whatsapp" size="sm" />
            <WhatsAppButton href={CHECKOUT_URL} keyword="Assinatura UTM Play" label="Assinar Agora" variant="slate" size="sm" />
          </div>
        </div>

        <div className="md:col-span-4">
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#18181B]">
            Explorar UTM Play
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#52525B]">
            <li><Link to="/planos" className="hover:text-[#F43F5E] transition-colors">Planos UTM Play</Link></li>
            <li><Link to="/beneficios" className="hover:text-[#F43F5E] transition-colors">Benefícios 4K</Link></li>
            <li><Link to="/como-funciona" className="hover:text-[#F43F5E] transition-colors">Como Ativar</Link></li>
            <li><Link to="/teste" className="hover:text-[#F43F5E] transition-colors">Teste Grátis</Link></li>
            <li><Link to="/blog" className="hover:text-[#F43F5E] transition-colors">Blog & Tutoriais</Link></li>
            <li><Link to="/faq" className="hover:text-[#F43F5E] transition-colors">Perguntas Frequentes</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#18181B]">
            Institucional
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#52525B]">
            <li><Link to="/contato" className="hover:text-[#F43F5E] transition-colors">Contato Oficial</Link></li>
            <li><Link to="/politica-de-privacidade" className="hover:text-[#F43F5E] transition-colors">Política de Privacidade</Link></li>
            <li><Link to="/termos-de-uso" className="hover:text-[#F43F5E] transition-colors">Termos de Uso</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-zinc-200 bg-[#FAFAFA]">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-[#52525B] sm:flex-row">
          <p>© {year} UTM Play. Todos os direitos reservados.</p>
          <p>Compatível com Smart TV, Android TV Box, Fire Stick, Celular e MAG.</p>
        </div>
      </div>
    </footer>
  );
}

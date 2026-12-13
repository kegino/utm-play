export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "O que é o UTM Play e como funciona a ativação por código?",
    a: "O UTM Play é uma plataforma de acesso IPTV com mais de 35.000 canais ao vivo, filmes, séries e esportes em 4K, Full HD, HD e SD. A ativação pode ser feita em poucos minutos inserindo o código do servidor (como o código newsttr com suporte assistido pelo WhatsApp) ou utilizando dados de login rápido e lista M3U.",
  },
  {
    q: "Como solicitar um teste grátis do UTM Play em 4K?",
    a: "Basta clicar em qualquer botão de Teste Grátis aqui no site para abrir o atendimento oficial no WhatsApp. Nossa equipe envia as instruções do aplicativo compatível, o código de ativação e libera seu acesso temporário sem exigir cartão de crédito.",
  },
  {
    q: "Em quais aparelhos o UTM Play funciona?",
    a: "O UTM Play é compatível com Smart TVs Samsung (Tizen), LG (webOS), Android TV, Google TV, Roku, Amazon Fire TV Stick, TV Box Android, celulares Android, iPhone (iOS), computadores e aparelhos MAG. Também oferece compatibilidade com M3U, HLS, MPEGTS e RTMP.",
  },
  {
    q: "O UTM Play trava durante jogos ao vivo ou filmes em 4K?",
    a: "Não. A infraestrutura utiliza servidores otimizados com compressão H265 (HEVC) e roteamento de baixa latência no Brasil, garantindo fluidez até em horários de pico como finais de campeonato. Recomendamos internet estável de 15 Mbps para Full HD e 30 Mbps para 4K.",
  },
  {
    q: "Quais são os planos disponíveis e como faço o pagamento?",
    a: "Você pode escolher entre Mensal (R$35), Trimestral (R$90), Semestral (R$170) ou Anual (R$280). Todos os planos dão acesso ao mesmo catálogo completo de 35.000+ canais e VOD. O pagamento é feito via Pix, cartão ou boleto no link oficial, com liberação rápida.",
  },
  {
    q: "Qual código devo colocar no UTM Play para liberar o servidor?",
    a: "No campo de servidor do aplicativo UTM Play você pode utilizar o código informado pelo nosso suporte (como o código newsttr) junto com seu usuário e senha ativos. Caso prefira, nossa equipe acompanha toda a configuração passo a passo no WhatsApp.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "O catálogo do UTM Play inclui futebol, filmes dublados, legendados e infantil?",
    a: "Sim. O catálogo reúne canais abertos e fechados, futebol nacional e internacional, UFC, Fórmula 1, NBA, pay-per-view, desenhos infantis, categoria adulto (+18 com proteção por senha) e milhares de filmes e séries dublados e legendados.",
  },
  {
    q: "Posso usar o mesmo plano em mais de um aparelho ao mesmo tempo?",
    a: "Você pode instalar o aplicativo em diferentes dispositivos, como sua Smart TV e seu celular. Cada assinatura padrão libera uma tela simultânea, mas você pode adicionar pontos extras pelo WhatsApp sempre que precisar assistir em dois aparelhos ao mesmo tempo.",
  },
  {
    q: "A assinatura tem fidelidade ou renovação automática no cartão?",
    a: "Não existe multa nem cobrança automática surpresa. Quando o período do seu plano estiver próximo do fim, basta avisar pelo WhatsApp para renovar pelo prazo que desejar, mantendo seus favoritos intactos.",
  },
  {
    q: "Como funciona o suporte técnico caso eu precise configurar na Smart TV ou TV Box?",
    a: "Nosso suporte é 100% humano pelo WhatsApp todos os dias, incluindo finais de semana e feriados. Enviamos guias claros para Samsung, LG, TV Box, Fire Stick e smartphones, além de auxiliar com ajustes de DNS, buffer e decodificador H265.",
  },
];

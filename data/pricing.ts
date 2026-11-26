export const sitePlans = [
  {
    id: "simples", name: "Site simples", cta: "Quero o site simples",
    upfront: "79", monthly: "29", delivery: "Pronto em 5 a 7 dias úteis",
    description: "Uma página para mostrar o que você faz e levar o cliente ao WhatsApp.",
    features: ["Página única completa", "Serviços, localização e WhatsApp", "Pronto para computador e celular", "2 rodadas de revisões"],
  },
  {
    id: "agendamento", name: "Site com agendamento", cta: "Quero agenda online", recommended: true,
    upfront: "147", installment: "12,25", monthly: "29", delivery: "Pronto em 7 a 10 dias úteis",
    description: "Seu cliente escolhe serviço, profissional e horário sem troca de mensagens.",
    features: ["Tudo do site simples", "Agenda online com serviços e horários", "Confirmação pelo WhatsApp", "2 rodadas de revisões"],
  },
  {
    id: "pedidos", name: "Sistema de pedidos", cta: "Quero receber pedidos",
    upfront: "247", installment: "20,58", monthly: "29", delivery: "Pronto em 10 a 15 dias úteis",
    description: "Cardápio, pedidos e painel para vender direto, sem comissão de aplicativo.",
    features: ["Cardápio ou catálogo online", "Pedido com delivery ou retirada", "Painel para gerenciar pedidos", "2 rodadas de revisões"],
  },
  {
    id: "presenca", name: "Presença completa", cta: "Quero o pacote completo",
    pricePrefix: "a partir de", upfront: "690", monthly: "59",
    delivery: "Site pronto em 7 a 10 dias úteis; ficha do Google e domínio assim que o cliente liberar o acesso.",
    description: "Para ser encontrado no Google, receber pedidos de horário e juntar avaliações.",
    features: [
      "Página com botão de agendar pelo WhatsApp: a mensagem já vai pronta com o serviço e o período",
      "Ficha do Google ajustada: site ligado, fotos, horários e categorias",
      "Cartão com QR code que abre direto a tela de avaliar no Google",
      "Domínio .com.br registrado no seu nome",
      "Manutenção todo mês",
    ],
    note: "Não tem agenda própria nem guarda dados dos seus clientes: o horário é combinado no WhatsApp. Não prometemos posição no Google nem número de clientes.",
  },
] as const;

export type PlanId = (typeof sitePlans)[number]["id"];

export const customSolutions = ["E-commerce", "Sistema", "SaaS", "Aplicativo", "Projeto personalizado"] as const;

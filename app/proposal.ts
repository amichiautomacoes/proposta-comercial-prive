export const pillars = {
  bronze: {
    title: "Ampliar a presença digital",
    description: "Fortalecer a presença do Privé no Google e facilitar o acesso às informações da casa.",
  },
  silver: {
    title: "Potencializar o alcance da marca",
    description: "Ampliar o alcance da Privé Lounge e a divulgação dos eventos com anúncios e produção audiovisual.",
  },
  gold: {
    title: "Otimizar a operação de vendas",
    description: "Facilitar os pedidos, agilizar o atendimento e acompanhar as vendas em tempo real.",
  },
} as const;

export type Price = { current: string; previous?: string; discount?: string };

export const plans = [
  {
    id: "bronze",
    name: "Ranking Interativo de Consumo",
    category: "Posicionamento digital",
    goal: "Ser encontrado",
    setup: { current: "R$ 3.000" },
    monthly: { current: "R$ 300" },
    services: [
      "Mini App",
      "Ranking Interativo",
      "Vídeos para Telão",
    ],
  },
  {
    id: "silver",
    name: "Posicionamento Digital",
    category: "Marketing e crescimento",
    goal: "Atrair clientes",
    setup: { current: "R$ 3.000" },
    monthly: { current: "R$ 2.700" },
    services: [
      "Google Meu Negócio",
      "Site",
      "Plaquinha NFC",
      "Tráfego Pago",
      "4 vídeos mensais para Instagram/Telão",
    ],
  },
  {
    id: "gold",
    name: "Automação dos pedidos",
    category: "Automação e vendas",
    goal: "Vender mais por mesa",
    setup: { current: "R$ 5.000" },
    monthly: { current: "R$ 500" },
    services: [
      "Cardápio Digital",
      "Gestão de Pedidos em Tempo Real",
      "Painel de Controle de Vendas",
    ],
  },
] as const;

export const completePackage = {
  name: "Pacote completo",
  setup: { current: "R$ 8.000", previous: "R$ 12.000", discount: "−33%" },
  monthly: { current: "R$ 3.000", previous: "R$ 3.500", discount: "−16%" },
  savings: "Economia de R$ 4.000 na implantação e R$ 500 todo mês.",
};


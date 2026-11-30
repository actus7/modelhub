/** Níveis do roteamento automático (`model: "auto"`), na ordem do score de complexidade. */
export const ROUTING_TIERS = [
  {
    id: "simple",
    label: "Simples",
    hint: "score 0–15",
    description: "Perguntas diretas e bate-papo casual. Use o modelo mais barato aqui.",
  },
  {
    id: "standard",
    label: "Padrão",
    hint: "score 16–40",
    description: "Texto do dia a dia, código simples, resumos.",
  },
  {
    id: "complex",
    label: "Complexo",
    hint: "score 41–65",
    description: "Raciocínio multi-etapa, análise, contexto longo.",
  },
  {
    id: "reasoning",
    label: "Raciocínio",
    hint: "score 66+",
    description: "Matemática, lógica formal, planejamento profundo.",
  },
] as const;

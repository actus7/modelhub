"use client";

import { useState } from "react";

import { ROUTING_TIERS } from "@/components/dashboard/routing/tiers";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { scoreComplexity } from "@/server/lib/routing/complexity-scorer";

const PRESETS = [
  // Cada preset cai num nível diferente com o scorer atual (simple → reasoning).
  { label: "Bate-papo", prompt: "Oi! Tudo bem?" },
  {
    label: "Código",
    prompt: "Escreva uma função em Python que remove duplicados de uma lista mantendo a ordem.",
  },
  {
    label: "Arquitetura",
    prompt:
      "Desenhe a arquitetura de um sistema de pagamentos: filas, idempotência, conciliação, monitoramento e plano de rollout.",
  },
  {
    label: "Raciocínio",
    prompt:
      "Prove passo a passo que a raiz quadrada de 2 é irracional e depois generalize a prova para qualquer primo p.",
  },
] as const;

const SIGNAL_LABELS: Record<string, string> = {
  short_message: "mensagem curta",
  medium_prompt: "prompt médio",
  long_prompt: "prompt longo",
  code_block: "bloco de código",
  inline_code: "código inline",
  math_notation: "notação matemática",
  multi_step: "várias etapas",
  reasoning_keywords: "pede raciocínio",
  formal_logic: "lógica formal",
  multi_question: "várias perguntas",
  compound_question: "pergunta composta",
  technical_term: "termos técnicos",
  domain_vocabulary: "vocabulário técnico",
  structured_output: "saída estruturada",
  complex_deliverable: "entrega complexa",
  planning: "planejamento",
  quality_review: "revisão de qualidade",
  iterative_refinement: "refinamento iterativo",
  architecture_floor: "pedido de arquitetura",
  standard_task_floor: "código ou análise",
  tools_floor: "usa ferramentas",
  large_context: "contexto longo",
  deep_conversation: "conversa longa",
  medium_conversation: "conversa média",
  forced_reasoning: "raciocínio explícito",
  multi_objective_reasoning: "vários objetivos",
};

/** Demo ao vivo do roteamento: roda o mesmo scoreComplexity que a API usa em `model: "auto"`. */
export function RoutingDemo() {
  const [prompt, setPrompt] = useState<string>(PRESETS[2].prompt);
  const result = scoreComplexity([{ role: "user", content: prompt }]);
  const activeIndex = ROUTING_TIERS.findIndex((tier) => tier.id === result.tier);

  return (
    <Card className="gap-0 overflow-hidden rounded-3xl py-0 shadow-xl">
      <div className="border-b p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm text-muted-foreground">Experimente:</span>
          {PRESETS.map((preset) => (
            <Button
              key={preset.label}
              size="xs"
              variant={prompt === preset.prompt ? "secondary" : "outline"}
              onClick={() => setPrompt(preset.prompt)}
            >
              {preset.label}
            </Button>
          ))}
        </div>
        <Textarea
          aria-label="Digite um prompt para ver o nível escolhido"
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          rows={3}
          className="resize-none text-base"
          placeholder="Digite qualquer pergunta…"
        />
        <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
          Nível escolhido:{" "}
          <span className="font-semibold text-foreground">
            {ROUTING_TIERS[activeIndex]?.label ?? result.tier}
          </span>{" "}
          <span className="font-mono tabular-nums">· score {Math.round(result.rawScore)}</span>
        </p>
        <div className="mt-3 flex min-h-6 flex-wrap gap-1.5">
          {result.signals.map((signal) => (
            <Badge key={signal} variant="secondary" className="font-normal">
              {SIGNAL_LABELS[signal] ?? signal.replaceAll("_", " ")}
            </Badge>
          ))}
        </div>
      </div>

      <ol className="grid grid-cols-2 lg:grid-cols-4">
        {ROUTING_TIERS.map((tier, i) => {
          const active = i === activeIndex;
          return (
            <li
              key={tier.id}
              aria-current={active ? "step" : undefined}
              className={cn(
                "border-t border-r p-5 transition-colors duration-300 even:border-r-0 lg:border-t-0 lg:even:border-r lg:last:border-r-0",
                active ? "bg-primary text-primary-foreground" : "text-muted-foreground",
              )}
            >
              <p className="font-mono text-xs opacity-80">nível {i + 1}</p>
              <p className={cn("mt-1 text-lg font-semibold", !active && "text-foreground")}>
                {tier.label}
              </p>
              <p className="mt-1 text-sm leading-snug opacity-90">{tier.description}</p>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}

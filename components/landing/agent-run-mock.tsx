"use client";

import { useEffect, useState } from "react";
import {
  BotIcon,
  CheckIcon,
  FileTextIcon,
  GlobeIcon,
  Loader2Icon,
  SearchIcon,
  type LucideIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Step {
  tool: string;
  detail: string;
  icon: LucideIcon;
}

// ponytail: execução ilustrativa; os nomes são as ferramentas reais de server/harness/core-tools.ts.
const STEPS: readonly Step[] = [
  {
    tool: "web_search",
    detail: "preço por milhão de tokens groq deepseek mistral",
    icon: SearchIcon,
  },
  { tool: "web_fetch", detail: "3 páginas de preços lidas", icon: GlobeIcon },
  {
    tool: "project_file_write",
    detail: "precos-providers.md salvo no projeto",
    icon: FileTextIcon,
  },
];
const STEP_MS = 1400;
const RESTART_MS = 4000;

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** Linha do tempo de uma execução do agente, chamando ferramentas em sequência. */
export function AgentRunMock() {
  const [done, setDone] = useState(0);

  useEffect(() => {
    let cancelled = false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(STEPS.length + 1);
      return;
    }

    async function run() {
      while (!cancelled) {
        for (let i = 0; i <= STEPS.length + 1 && !cancelled; i++) {
          setDone(i);
          await sleep(STEP_MS);
        }
        await sleep(RESTART_MS);
      }
    }

    void run();
    return () => {
      cancelled = true;
    };
  }, []);

  const finished = done > STEPS.length;

  return (
    <Card
      className="gap-0 rounded-3xl py-0 shadow-xl"
      role="img"
      aria-label="Agente executando ferramentas"
    >
      <div className="border-b p-5">
        <p className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-primary px-3.5 py-2.5 text-sm text-primary-foreground">
          Pesquise o preço atual de 3 providers e salve uma tabela no projeto.
        </p>
      </div>

      <ol className="flex flex-col gap-3 p-5">
        {STEPS.map((step, i) => {
          const state = i < done ? "done" : i === done ? "running" : "pending";
          return (
            <li
              key={step.tool}
              className={cn(
                "flex items-center gap-3 rounded-xl border bg-background px-3.5 py-3 transition-opacity duration-500",
                state === "pending" && "opacity-30",
              )}
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted">
                <step.icon className="size-4 text-muted-foreground" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-xs font-semibold">{step.tool}</p>
                <p className="truncate text-sm text-muted-foreground">{step.detail}</p>
              </div>
              {state === "done" && <CheckIcon className="size-4 text-primary" />}
              {state === "running" && (
                <Loader2Icon className="size-4 animate-spin text-muted-foreground" />
              )}
            </li>
          );
        })}
      </ol>

      <div
        className={cn(
          "flex gap-2.5 border-t p-5 transition-opacity duration-500",
          finished ? "opacity-100" : "opacity-0",
        )}
      >
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <BotIcon className="size-3.5" />
        </span>
        <div className="text-sm">
          <p>
            Pronto. Salvei a comparação em <span className="font-mono">precos-providers.md</span>.
          </p>
          <div className="mt-2 flex gap-1.5">
            <Badge variant="outline">3 ferramentas</Badge>
            <Badge variant="outline">1 arquivo</Badge>
          </div>
        </div>
      </div>
    </Card>
  );
}

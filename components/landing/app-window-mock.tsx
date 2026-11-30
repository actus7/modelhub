"use client";

import { useEffect, useState } from "react";
import {
  BotIcon,
  ChevronDownIcon,
  FileTextIcon,
  FolderIcon,
  MessageSquareIcon,
  PaperclipIcon,
  PlusIcon,
  SendIcon,
  UserIcon,
} from "lucide-react";

import type { DemoModel } from "@/components/landing/landing-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STREAM_MS = 16;
const HOLD_MS = 3200;
const SIDEBAR_TODAY = [
  "Comparar custos de API",
  "Resumo do relatório Q3",
  "Refatorar auth middleware",
];
const SIDEBAR_PROJECTS = ["Documentação do produto", "Landing page"];
// ponytail: métricas e resposta ilustrativas; espelham o formato real de formatBackstageInline.
const REPLY =
  "Resumo do relatório Q3:\n\n• Receita +18% no trimestre, puxada pelo plano anual.\n• Custo de infraestrutura caiu 22% após a troca de modelos.\n• Risco principal: concentração em 2 clientes (41% da receita).\n\nQuer que eu monte uma tabela comparando com o Q2?";
const BACKSTAGE = [
  { ttft: 182, tps: 412.3 },
  { ttft: 640, tps: 88.1 },
  { ttft: 395, tps: 164.7 },
];

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

function Pill({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-8 items-center gap-1.5 rounded-md border bg-background px-3 text-xs font-medium shadow-xs",
        className,
      )}
    >
      {children}
      <ChevronDownIcon className="size-3.5 opacity-50" />
    </span>
  );
}

/** Réplica da tela de chat do app, com resposta em streaming e troca de modelo. */
export function AppWindowMock({ models }: { models: readonly DemoModel[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [streaming, setStreaming] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = Math.min(models.length, BACKSTAGE.length);

    async function run() {
      for (let i = 0; !cancelled && count > 0; i = (i + 1) % count) {
        setIndex(i);
        setStreaming(true);
        if (reduceMotion) {
          setText(REPLY);
          setStreaming(false);
          return;
        }
        for (let c = 1; c <= REPLY.length && !cancelled; c += 2) {
          setText(REPLY.slice(0, c));
          await sleep(STREAM_MS);
        }
        setText(REPLY);
        setStreaming(false);
        await sleep(HOLD_MS);
      }
    }

    void run();
    return () => {
      cancelled = true;
    };
  }, [models]);

  const model = models[index];
  const [providerId, ...modelParts] = (model?.id ?? "").split("/");
  const metrics = BACKSTAGE[index] ?? BACKSTAGE[0];

  return (
    <div
      aria-label="Prévia da tela de chat do ModelHub"
      role="img"
      className="overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-2xl ring-1 ring-foreground/5"
    >
      <div className="flex items-center gap-3 border-b bg-muted/40 px-4 py-2.5">
        <div aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-foreground/15" />
          <span className="size-2.5 rounded-full bg-foreground/15" />
          <span className="size-2.5 rounded-full bg-foreground/15" />
        </div>
        <span className="mx-auto rounded-md bg-background px-3 py-0.5 font-mono text-[11px] text-muted-foreground">
          modelhub.com.br/chat
        </span>
      </div>

      <div className="flex h-[440px] text-left sm:h-[500px]">
        <aside className="hidden w-60 shrink-0 flex-col gap-5 border-r bg-sidebar p-3 text-sidebar-foreground md:flex">
          <Button size="sm" variant="outline" tabIndex={-1} className="justify-start">
            <PlusIcon /> Nova conversa
          </Button>
          <div className="flex flex-col gap-0.5 text-[13px]">
            <p className="px-2 pb-1 text-[11px] font-medium text-muted-foreground">Hoje</p>
            {SIDEBAR_TODAY.map((title, i) => (
              <span
                key={title}
                className={cn(
                  "flex items-center gap-2 truncate rounded-md px-2 py-1.5",
                  i === 1 && "bg-sidebar-accent text-sidebar-accent-foreground",
                )}
              >
                <MessageSquareIcon className="size-3.5 shrink-0 opacity-60" />
                <span className="truncate">{title}</span>
              </span>
            ))}
          </div>
          <div className="flex flex-col gap-0.5 text-[13px]">
            <p className="px-2 pb-1 text-[11px] font-medium text-muted-foreground">Projetos</p>
            {SIDEBAR_PROJECTS.map((title) => (
              <span key={title} className="flex items-center gap-2 truncate rounded-md px-2 py-1.5">
                <FolderIcon className="size-3.5 shrink-0 opacity-60" />
                <span className="truncate">{title}</span>
              </span>
            ))}
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center gap-2 border-b px-4 py-2.5">
            <Pill>{model?.provider ?? "Provider"}</Pill>
            <Pill className="min-w-0 font-mono">
              <span className="truncate">{modelParts.join("/") || providerId}</span>
            </Pill>
          </div>

          <div className="flex flex-1 flex-col gap-5 overflow-hidden px-4 py-5 sm:px-6">
            <div className="flex flex-row-reverse gap-2.5">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <UserIcon className="size-3.5" />
              </span>
              <div className="flex max-w-[85%] flex-col items-end gap-1.5 sm:max-w-[75%]">
                <span className="inline-flex items-center gap-1.5 rounded-lg border bg-background px-2.5 py-1.5 text-xs">
                  <FileTextIcon className="size-3.5 text-primary" /> relatorio-q3.pdf
                </span>
                <p className="rounded-2xl rounded-tr-md bg-primary px-3.5 py-2.5 text-sm text-primary-foreground">
                  Resume os pontos principais desse relatório.
                </p>
              </div>
            </div>

            <div className="flex gap-2.5">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <BotIcon className="size-3.5" />
              </span>
              <div className="flex max-w-[85%] flex-col gap-1 sm:max-w-[75%]">
                <p className="rounded-2xl rounded-tl-md bg-muted px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line">
                  {text}
                  {streaming && (
                    <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-foreground/60 align-middle" />
                  )}
                </p>
                <p
                  className={cn(
                    "px-1 font-mono text-[11px] text-muted-foreground transition-opacity",
                    streaming ? "opacity-0" : "opacity-100",
                  )}
                >
                  TTFT {metrics?.ttft}ms · {metrics?.tps} tok/s · {model?.id}
                </p>
              </div>
            </div>
          </div>

          <div className="m-3 mt-0 flex items-center gap-2 rounded-2xl border bg-background p-2 pl-3 shadow-xs sm:m-4 sm:mt-0">
            <PaperclipIcon className="size-4 text-muted-foreground" />
            <span className="flex-1 text-sm text-muted-foreground">Pergunte algo...</span>
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <SendIcon className="size-4" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { DemoModel } from "@/components/landing/landing-data";

const STREAM_MS = 18;
const HOLD_MS = 2600;

// ponytail: respostas ilustrativas fixas; o chat real fica em /chat.
const REPLY_TEXTS = [
  "É o endereço-raiz da API: mude ele e o mesmo código passa a falar com outro servidor.",
  "Base URL é o prefixo comum de todas as rotas da API. Trocar ele redireciona suas chamadas sem mudar o resto.",
  "É o endereço da casa da API. Mudou o endereço, o carteiro (seu SDK) entrega no lugar novo.",
] as const;

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export function ChatDemo({ models }: { models: readonly DemoModel[] }) {
  const replies = useMemo(
    () =>
      REPLY_TEXTS.flatMap((text, i) => {
        const demo = models[i];
        return demo ? [{ model: demo.id, who: demo.provider, text }] : [];
      }),
    [models],
  );
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");

  useEffect(() => {
    let cancelled = false;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    async function run() {
      for (let i = 0; !cancelled; i = (i + 1) % replies.length) {
        const reply = replies[i];
        if (!reply) return;
        setIndex(i);
        if (reduceMotion) return setText(reply.text);
        for (let c = 1; c <= reply.text.length && !cancelled; c++) {
          setText(reply.text.slice(0, c));
          await sleep(STREAM_MS);
        }
        await sleep(HOLD_MS);
      }
    }

    void run();
    return () => {
      cancelled = true;
    };
  }, [replies]);

  const reply = replies[index] ?? replies[0];
  if (!reply) return null;

  return (
    <Card
      className="h-[420px] gap-0 overflow-hidden rounded-3xl py-0"
      aria-label="Exemplo de conversa no chat do ModelHub"
    >
      <div className="flex items-center justify-between border-b px-4 py-3">
        <Badge variant="outline" className="rounded-full px-3 py-1 font-mono text-xs">
          {reply.model}
        </Badge>
        <span className="font-mono text-xs text-muted-foreground">streaming</span>
      </div>

      <div className="flex flex-1 flex-col gap-4 overflow-hidden p-6 text-[15px] leading-relaxed">
        <p className="max-w-[85%] self-end rounded-2xl rounded-br-sm bg-primary px-4 py-3 text-primary-foreground">
          Explica base URL em uma frase.
        </p>
        <div className="max-w-[85%]">
          <p className="mb-1.5 font-mono text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
            {reply.who}
          </p>
          <p className="text-foreground">{text}</p>
        </div>
      </div>

      <div className="m-4 mt-0 flex items-center justify-between rounded-full border bg-background py-2 pr-2 pl-5 text-[15px] text-muted-foreground">
        Pergunte qualquer coisa
        <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <ArrowUpIcon className="size-4" />
        </span>
      </div>
    </Card>
  );
}

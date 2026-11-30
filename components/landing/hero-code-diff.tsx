"use client";

import { useEffect, useState, type ReactNode } from "react";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { DemoModel } from "@/components/landing/landing-data";

const NEW_URL = '"https://www.modelhub.com.br/v1"';
const START_DELAY_MS = 1200;
const URL_TYPE_MS = 30;
const MODEL_TYPE_MS = 20;
const MODEL_HOLD_MS = 1800;

type Phase = "idle" | "typing" | "done";

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

function Str({ children }: { children: ReactNode }) {
  return <span className="text-slate-50">{children}</span>;
}

function Kw({ children }: { children: ReactNode }) {
  return <span className="text-slate-500">{children}</span>;
}

function Line({
  n,
  mark,
  className,
  children,
}: {
  n: number | string;
  mark?: "-" | "+";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn("flex whitespace-pre", className)}>
      <span
        aria-hidden
        className={cn(
          "w-10 shrink-0 pr-4 text-right text-slate-600 select-none",
          mark === "-" && "text-red-400",
          mark === "+" && "text-emerald-400",
        )}
      >
        {mark ?? n}
      </span>
      <span>{children}</span>
    </div>
  );
}

/** Diff animado: troca a base URL da OpenAI pela do ModelHub e alterna os modelos. */
export function HeroCodeDiff({ models }: { models: readonly DemoModel[] }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [url, setUrl] = useState("");
  const [modelIndex, setModelIndex] = useState(0);
  const [modelText, setModelText] = useState(`"${models[0]?.id ?? ""}"`);

  useEffect(() => {
    let cancelled = false;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    async function typeInto(set: (value: string) => void, text: string, speed: number) {
      if (reduceMotion) return set(text);
      for (let i = 1; i <= text.length && !cancelled; i++) {
        set(text.slice(0, i));
        await sleep(speed);
      }
    }

    async function run() {
      await sleep(reduceMotion ? 0 : START_DELAY_MS);
      if (cancelled) return;
      setPhase("typing");
      await typeInto(setUrl, NEW_URL, URL_TYPE_MS);
      if (cancelled) return;
      setPhase("done");
      if (reduceMotion || models.length < 2) return;

      for (let i = 1; !cancelled; i = (i + 1) % models.length) {
        await sleep(MODEL_HOLD_MS);
        const next = models[i];
        if (cancelled || !next) return;
        setModelIndex(i);
        await typeInto(setModelText, `"${next.id}"`, MODEL_TYPE_MS);
      }
    }

    void run();
    return () => {
      cancelled = true;
    };
  }, [models]);

  const changed = phase !== "idle";

  return (
    <Card
      className="gap-0 overflow-hidden rounded-3xl border-slate-800 bg-slate-950 py-0 text-slate-300 shadow-2xl"
      aria-label="Exemplo: trocar a base URL no SDK da OpenAI pela do ModelHub"
    >
      <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
        <div aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-slate-700" />
          <span className="size-2.5 rounded-full bg-slate-700" />
          <span className="size-2.5 rounded-full bg-slate-700" />
        </div>
        <span className="font-mono text-xs text-slate-500">app.py</span>
      </div>

      <div aria-hidden className="overflow-x-auto py-5 font-mono text-[13px] leading-7">
        <Line n={1}>
          <Kw>from</Kw> openai <Kw>import</Kw> OpenAI
        </Line>
        <Line n={2} />
        <Line n={3}>client = OpenAI(</Line>
        <Line
          n={4}
          mark={changed ? "-" : undefined}
          className={cn("transition-colors", changed && "bg-red-500/10")}
        >
          {"    "}base_url=
          <span className={cn(changed ? "text-red-300 line-through" : "text-slate-50")}>
            &quot;https://api.openai.com/v1&quot;
          </span>
          ,
        </Line>
        {changed && (
          <Line n={4} mark="+" className="bg-emerald-500/10">
            {"    "}base_url=<span className="text-emerald-300">{url}</span>
            {phase === "typing" && (
              <span className="ml-px inline-block h-4 w-2 animate-pulse bg-slate-50 align-middle" />
            )}
            {phase === "done" && ","}
          </Line>
        )}
        <Line n={5}>
          {"    "}api_key=os.environ[<Str>&quot;MODELHUB_KEY&quot;</Str>],
        </Line>
        <Line n={6}>)</Line>
        <Line n={7} />
        <Line n={8}>r = client.chat.completions.create(</Line>
        <Line n={9}>
          {"    "}model=
          <span className="rounded bg-slate-800 px-1 text-slate-50">{modelText}</span>,
        </Line>
        <Line n={10}>
          {"    "}messages=[{"{"}
          <Str>&quot;role&quot;</Str>: <Str>&quot;user&quot;</Str>, <Str>&quot;content&quot;</Str>:{" "}
          <Str>&quot;Olá!&quot;</Str>
          {"}"}],
        </Line>
        <Line n={11}>)</Line>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-slate-800 px-5 py-3 font-mono text-xs">
        <span className="text-emerald-300">● mesma resposta, formato OpenAI</span>
        <span className="truncate text-slate-500">via {models[modelIndex]?.provider}</span>
      </div>
    </Card>
  );
}

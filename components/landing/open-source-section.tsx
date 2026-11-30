import { HeartIcon, StarIcon, TriangleIcon } from "lucide-react";

import { GithubIcon } from "@/components/landing/github-icon";
import {
  GITHUB_URL,
  SPONSOR_URL,
  VERCEL_DEPLOY_URL,
  formatStars,
} from "@/components/landing/landing-data";
import { SectionHeading } from "@/components/landing/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const SELF_HOST = `git clone ${GITHUB_URL}
cd modelhub
pnpm install
pnpm dev`;

const FACTS = [
  { value: "MIT", label: "licença" },
  { value: "Next.js 16", label: "+ Hono e Prisma" },
  { value: "Neon", label: "Postgres serverless" },
] as const;

export function OpenSourceSection({ stars }: { stars: number | null }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="landing-reveal grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            title={
              <>
                Código aberto. <strong>Rode onde quiser.</strong>
              </>
            }
            description="Use a versão hospedada de graça ou suba a sua própria instância na Vercel em um clique. Suas chaves, seu banco, suas regras."
          />
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-6">
            {FACTS.map((fact) => (
              <div key={fact.value} className="flex flex-col-reverse">
                <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                <dd className="text-2xl font-extrabold tracking-tight">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                <GithubIcon /> Ver no GitHub
                {stars !== null && (
                  <span className="inline-flex items-center gap-1 opacity-80">
                    <StarIcon className="size-3.5 fill-current" /> {formatStars(stars)}
                  </span>
                )}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={VERCEL_DEPLOY_URL} target="_blank" rel="noreferrer">
                <TriangleIcon className="fill-current" /> Deploy na Vercel
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href={SPONSOR_URL} target="_blank" rel="noreferrer">
                <HeartIcon /> Patrocinar
              </a>
            </Button>
          </div>
        </div>

        <Card className="gap-0 overflow-hidden rounded-3xl border-slate-800 bg-slate-950 py-0 text-slate-100 shadow-2xl">
          <div className="flex items-center gap-1.5 border-b border-slate-800 px-5 py-3.5">
            <span className="size-2.5 rounded-full bg-slate-700" />
            <span className="size-2.5 rounded-full bg-slate-700" />
            <span className="size-2.5 rounded-full bg-slate-700" />
            <span className="ml-auto font-mono text-xs text-slate-500">terminal</span>
          </div>
          <pre className="overflow-x-auto p-6 font-mono text-sm leading-7">
            {SELF_HOST.split("\n").map((line) => (
              <span key={line} className="block">
                <span className="text-slate-500 select-none">$ </span>
                {line}
              </span>
            ))}
          </pre>
        </Card>
      </div>
    </section>
  );
}

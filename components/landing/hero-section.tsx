import { StarIcon } from "lucide-react";

import { AppWindowMock } from "@/components/landing/app-window-mock";
import { AuthButtons } from "@/components/landing/auth-buttons";
import {
  DEMO_MODELS,
  GITHUB_URL,
  PROVIDER_LABELS,
  formatStars,
} from "@/components/landing/landing-data";
import { ProviderMarquee } from "@/components/landing/provider-marquee";
import { Button } from "@/components/ui/button";

export function HeroSection({ stars }: { stars: number | null }) {
  return (
    <section className="relative overflow-hidden pt-16 md:pt-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[28rem] -z-10 mx-auto h-[36rem] max-w-5xl rounded-full bg-primary/25 blur-[120px]"
      />

      <div className="mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noreferrer"
          className="mb-8 inline-flex items-center gap-2 rounded-full border bg-background/60 py-1 pr-3 pl-1 text-sm text-muted-foreground backdrop-blur transition-colors hover:text-foreground"
        >
          <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">
            MIT
          </span>
          Open-source no GitHub
          {stars !== null && (
            <span className="inline-flex items-center gap-1 font-medium text-foreground">
              <StarIcon className="size-3.5 fill-current" /> {formatStars(stars)}
            </span>
          )}
        </a>

        <h1 className="text-5xl leading-[0.95] font-light tracking-tighter text-balance text-foreground sm:text-6xl lg:text-7xl">
          Todos os seus modelos de IA, <strong className="font-extrabold">em um só lugar.</strong>
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl">
          Chat, agentes, projetos e uma API compatível com OpenAI na frente de{" "}
          {PROVIDER_LABELS.length} providers. O roteamento automático escolhe o modelo certo para
          cada pergunta.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <AuthButtons size="lg" />
          <Button asChild size="lg" variant="ghost">
            <a href="#produto">Ver o produto ↓</a>
          </Button>
        </div>
        <p className="mt-5 text-sm text-muted-foreground">
          Gratuito · Sem cartão · Self-host em um clique
        </p>
      </div>

      <div className="landing-tilt mx-auto mt-16 max-w-6xl px-4 sm:px-6 md:mt-20">
        <AppWindowMock models={DEMO_MODELS} />
      </div>

      <ProviderMarquee />
    </section>
  );
}

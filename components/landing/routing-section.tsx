import { RouteIcon, ShieldCheckIcon, ZapIcon } from "lucide-react";

import { RoutingDemo } from "@/components/landing/routing-demo";
import { SectionHeading } from "@/components/landing/section-heading";

const POINTS = [
  {
    icon: RouteIcon,
    title: "Um modelo por nível",
    text: "Você escolhe no dashboard qual modelo atende cada nível: o barato no bate-papo, o forte no raciocínio.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Fallback automático",
    text: "Se o modelo escolhido falhar ou bater rate limit, o próximo candidato responde no lugar.",
  },
  {
    icon: ZapIcon,
    title: "Basta pedir auto",
    text: 'Mande "model": "auto" pela API ou escolha Auto no chat. Nada mais muda.',
  },
] as const;

export function RoutingSection() {
  return (
    <section id="roteamento" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24 md:py-32">
      <div className="landing-reveal grid gap-12 lg:grid-cols-[2fr_3fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            title={
              <>
                O modelo certo, <strong>sem você escolher.</strong>
              </>
            }
            description="Cada pergunta recebe um score de complexidade e cai num de quatro níveis. Perguntas simples vão para modelos baratos; as difíceis, para os mais capazes."
          />
          <ul className="mt-10 flex flex-col gap-6">
            {POINTS.map((point) => (
              <li key={point.title} className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <point.icon className="size-5" />
                </span>
                <div>
                  <p className="font-semibold">{point.title}</p>
                  <p className="mt-1 text-muted-foreground">{point.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0">
          <RoutingDemo />
          <p className="mt-3 text-center text-sm text-muted-foreground">
            Este demo roda o mesmo algoritmo de score que a API usa.
          </p>
        </div>
      </div>
    </section>
  );
}

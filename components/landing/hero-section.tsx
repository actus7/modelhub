import { AuthButtons } from "@/components/landing/auth-buttons";
import { HeroCodeDiff } from "@/components/landing/hero-code-diff";
import { DEMO_MODELS, PROVIDER_LABELS } from "@/components/landing/landing-data";
import { Separator } from "@/components/ui/separator";

export function HeroSection() {
  const facts = [
    { value: String(PROVIDER_LABELS.length), label: "providers" },
    { value: "1", label: "linha alterada" },
    { value: "R$ 0", label: "gratuito e open-source" },
  ];

  return (
    <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 pt-16 pb-24 md:pt-24 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-32">
      <div className="min-w-0">
        <h1 className="text-5xl leading-[0.98] font-light tracking-tighter text-balance text-foreground sm:text-6xl xl:text-7xl">
          Todos os modelos de IA. <span className="block font-extrabold">Uma base URL.</span>
        </h1>
        <p className="mt-7 max-w-md text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Converse no navegador ou chame a API no formato OpenAI.{" "}
          <strong className="font-semibold text-foreground">
            Seu código não muda, só o endereço.
          </strong>
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <AuthButtons size="lg" />
        </div>

        <Separator className="mt-11 mb-6 max-w-xl" />
        <dl className="flex gap-8">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse">
              <dt className="text-sm text-muted-foreground">{fact.label}</dt>
              <dd className="text-3xl font-extrabold tracking-tight text-foreground">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="min-w-0">
        <HeroCodeDiff models={DEMO_MODELS} />
      </div>
    </section>
  );
}

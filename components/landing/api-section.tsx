import { ApiCodeCard } from "@/components/landing/api-code-card";
import { HeroCodeDiff } from "@/components/landing/hero-code-diff";
import { DEMO_MODELS } from "@/components/landing/landing-data";
import { SectionHeading } from "@/components/landing/section-heading";

export function ApiSection() {
  return (
    <section id="api" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24 md:py-32">
      <SectionHeading
        className="landing-reveal"
        title={
          <>
            Já tem código rodando? <strong>Troque uma linha.</strong>
          </>
        }
        description={
          <>
            A API fala o formato da OpenAI:{" "}
            <code className="font-mono text-base">/v1/chat/completions</code> e{" "}
            <code className="font-mono text-base">/v1/models</code>. SDK oficial, LangChain, Cline,
            Kilo Code e qualquer cliente compatível funcionam trocando só a base URL.
          </>
        }
      />
      <div className="landing-reveal mt-14 grid gap-6 lg:grid-cols-2">
        <div className="min-w-0">
          <HeroCodeDiff models={DEMO_MODELS} />
        </div>
        <div className="min-w-0">
          <ApiCodeCard />
        </div>
      </div>
    </section>
  );
}

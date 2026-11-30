import { ApiCodeCard } from "@/components/landing/api-code-card";
import { ChatDemo } from "@/components/landing/chat-demo";
import { DEMO_MODELS } from "@/components/landing/landing-data";

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24 md:py-32">
      <h2 className="max-w-xl text-4xl leading-[1.04] font-light tracking-tighter text-balance sm:text-5xl">
        Duas portas. <span className="font-extrabold">Os mesmos modelos.</span>
      </h2>

      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        <div className="min-w-0">
          <ChatDemo models={DEMO_MODELS} />
          <h3 className="mt-6 text-xl font-semibold tracking-tight">No navegador</h3>
          <p className="mt-1 max-w-md text-muted-foreground">
            Crie a conta e converse. Troque de modelo no meio da conversa, com histórico salvo.
          </p>
        </div>
        <div className="min-w-0">
          <ApiCodeCard />
          <h3 className="mt-6 text-xl font-semibold tracking-tight">Pela API</h3>
          <p className="mt-1 max-w-md text-muted-foreground">
            Endpoint{" "}
            <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">
              /v1/chat/completions
            </code>
            . SDK oficial, LangChain ou qualquer cliente OpenAI.
          </p>
        </div>
      </div>
    </section>
  );
}

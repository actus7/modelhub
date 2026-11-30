const FEATURES = [
  {
    title: "Compatível com OpenAI",
    description:
      "Mesmo request, mesma resposta. Troque a base_url e o resto do código continua igual.",
  },
  {
    title: "Chat com streaming",
    description:
      "Respostas em tempo real, histórico de conversas e troca de modelo sem perder o contexto.",
  },
  {
    title: "Suas chaves, um lugar",
    description:
      "Conecte as credenciais de cada provider uma vez. Elas ficam criptografadas no servidor, e você gera API keys próprias.",
  },
  {
    title: "Seguro por padrão",
    description:
      "Autenticação forte, sessões isoladas e proteção anti-abuso desde o primeiro acesso.",
  },
  {
    title: "Nada para instalar",
    description: "Sem runtime, sem Docker, sem servidor. Abre no navegador ou responde por HTTP.",
  },
] as const;

export function FeaturesSection() {
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:py-32 lg:grid-cols-[5fr_7fr] lg:gap-20">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="max-w-md text-4xl leading-[1.04] font-light tracking-tighter text-balance sm:text-5xl">
          Feito para quem <span className="font-extrabold">já tem código rodando.</span>
        </h2>
        <p className="mt-6 max-w-sm text-muted-foreground">
          Nada de SDK novo, wrapper ou migração. O ModelHub fala o formato que seu projeto já
          entende.
        </p>
      </div>

      <ol className="border-b">
        {FEATURES.map((feature, index) => (
          <li key={feature.title} className="grid grid-cols-[4.5rem_1fr] border-t py-8">
            <span className="pt-1.5 font-mono text-sm text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">{feature.title}</h3>
              <p className="mt-2 max-w-xl text-muted-foreground">{feature.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

import { AgentRunMock } from "@/components/landing/agent-run-mock";
import { SectionHeading } from "@/components/landing/section-heading";
import { Badge } from "@/components/ui/badge";

const TOOLS = [
  "web_search",
  "web_fetch",
  "memory_search",
  "project_file_read",
  "project_file_write",
  "subagent",
] as const;

const CAPABILITIES = [
  {
    title: "Servidores MCP",
    text: "Conecte qualquer servidor MCP por URL e as ferramentas dele aparecem para o agente.",
  },
  {
    title: "Code Mode",
    text: "O agente orquestra várias ferramentas escrevendo código, executado num sandbox isolado.",
  },
  {
    title: "Skills e memória",
    text: "Instruções reutilizáveis e uma memória que o agente consulta entre conversas.",
  },
] as const;

export function AgentSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="landing-reveal grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="min-w-0 lg:order-2">
          <SectionHeading
            title={
              <>
                Um agente que <strong>faz, não só responde.</strong>
              </>
            }
            description="Ative as ferramentas e o modelo pesquisa na web, lê páginas, consulta a memória e escreve arquivos no seu projeto, com cada passo visível."
          />
          <div className="mt-8 flex flex-wrap gap-2">
            {TOOLS.map((tool) => (
              <Badge key={tool} variant="outline" className="font-mono">
                {tool}
              </Badge>
            ))}
          </div>
          <dl className="mt-10 grid gap-6 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {CAPABILITIES.map((item) => (
              <div key={item.title}>
                <dt className="font-semibold">{item.title}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="min-w-0 lg:order-1">
          <AgentRunMock />
        </div>
      </div>
    </section>
  );
}

import { FileCodeIcon, FileTextIcon, FolderIcon, MessageSquareIcon } from "lucide-react";

import { SectionHeading } from "@/components/landing/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const FILES = [
  { name: "guia-de-estilo.md", icon: FileTextIcon },
  { name: "api-reference.pdf", icon: FileTextIcon },
  { name: "componentes.tsx", icon: FileCodeIcon },
] as const;

const CANVAS_KINDS = ["HTML", "React", "Markdown", "Mermaid", "Código"] as const;

const CANVAS_SOURCE = `export default function Preco() {
  return (
    <div className="card">
      <h3>Plano Pro</h3>
      <p className="price">R$ 49</p>
      <button>Assinar</button>
    </div>
  );
}`;

function ProjectMock() {
  return (
    <Card className="gap-0 rounded-3xl py-0 shadow-xl" role="img" aria-label="Exemplo de projeto">
      <div className="flex items-center gap-3 border-b p-5">
        <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <FolderIcon className="size-4" />
        </span>
        <div>
          <p className="font-semibold">Documentação do produto</p>
          <p className="text-xs text-muted-foreground">12 conversas · 3 arquivos</p>
        </div>
      </div>
      <div className="flex flex-col gap-4 p-5">
        <div>
          <p className="mb-1.5 text-xs font-medium text-muted-foreground">Instruções do projeto</p>
          <p className="rounded-lg border bg-background p-3 text-sm">
            Responda em português, tom direto, sempre com exemplos de código em TypeScript.
          </p>
        </div>
        <div>
          <p className="mb-1.5 text-xs font-medium text-muted-foreground">Arquivos de contexto</p>
          <ul className="flex flex-col gap-1.5">
            {FILES.map((file) => (
              <li
                key={file.name}
                className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2 text-sm"
              >
                <file.icon className="size-4 text-muted-foreground" /> {file.name}
              </li>
            ))}
          </ul>
        </div>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <MessageSquareIcon className="size-4" /> Toda conversa do projeto já começa com esse
          contexto.
        </p>
      </div>
    </Card>
  );
}

function CanvasMock() {
  return (
    <Card
      className="gap-0 overflow-hidden rounded-3xl py-0 shadow-xl"
      role="img"
      aria-label="Canvas com código React e preview ao lado"
    >
      <div className="flex items-center justify-between border-b px-5 py-3">
        <p className="text-sm font-semibold">Canvas · card-de-preco.tsx</p>
        <Badge variant="secondary">React</Badge>
      </div>
      <div className="grid sm:grid-cols-2">
        <pre className="overflow-x-auto bg-slate-950 p-5 font-mono text-[12px] leading-relaxed text-slate-100">
          <code>{CANVAS_SOURCE}</code>
        </pre>
        <div className="flex items-center justify-center bg-muted/40 p-8">
          <div className="w-full max-w-[200px] rounded-2xl border bg-card p-5 text-center shadow-lg">
            <p className="text-sm font-medium text-muted-foreground">Plano Pro</p>
            <p className="my-2 text-3xl font-extrabold tracking-tight">R$ 49</p>
            <span className="block rounded-md bg-primary py-2 text-sm font-medium text-primary-foreground">
              Assinar
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}

export function ProjectsSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <SectionHeading
        className="landing-reveal"
        align="center"
        title={
          <>
            Projetos com contexto. <strong>Canvas com preview ao vivo.</strong>
          </>
        }
        description="Agrupe conversas com instruções e arquivos em comum. Quando o modelo gera uma interface, um diagrama ou um documento, ele abre no canvas para você ver, editar e baixar."
      />
      <div className="landing-reveal mt-14 grid gap-6 lg:grid-cols-[2fr_3fr]">
        <ProjectMock />
        <div className="flex min-w-0 flex-col gap-4">
          <CanvasMock />
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
            Renderiza:
            {CANVAS_KINDS.map((kind) => (
              <Badge key={kind} variant="outline">
                {kind}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { CheckIcon, MinusIcon } from "lucide-react";

import { SectionHeading } from "@/components/landing/section-heading";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const ROWS = [
  { feature: "Endpoint e chave", modelhub: "Um para todos", direct: "Um por provider" },
  { feature: "Trocar de modelo", modelhub: "Muda uma string", direct: "Nova conta, chave e SDK" },
  { feature: 'Roteamento por complexidade ("auto")', modelhub: true, direct: false },
  { feature: "Fallback quando o modelo falha", modelhub: true, direct: false },
  {
    feature: "Custo de todos os providers",
    modelhub: "Um painel",
    direct: "Um painel por provider",
  },
  { feature: "Chat web, projetos e canvas", modelhub: true, direct: "Depende do provider" },
  { feature: "Agente com ferramentas e MCP", modelhub: true, direct: "Você implementa" },
  {
    feature: "Credenciais",
    modelhub: "Criptografadas (AES-256-GCM)",
    direct: "Espalhadas em .env",
  },
  { feature: "Código aberto e self-host", modelhub: true, direct: false },
] as const;

function Value({ value, highlight }: { value: string | boolean; highlight?: boolean }) {
  if (value === true) {
    return <CheckIcon aria-label="Sim" className="size-5 text-primary" />;
  }
  if (value === false) {
    return <MinusIcon aria-label="Não" className="size-5 text-muted-foreground/60" />;
  }
  return <span className={highlight ? "font-medium" : "text-muted-foreground"}>{value}</span>;
}

export function ComparisonSection() {
  return (
    <section id="comparacao" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-24 md:py-32">
      <SectionHeading
        className="landing-reveal"
        align="center"
        title={
          <>
            ModelHub ou <strong>cada provider direto?</strong>
          </>
        }
        description="Você continua usando os mesmos modelos. Só para de administrar um contrato, uma chave e um painel para cada um."
      />
      <Card className="landing-reveal mt-14 overflow-hidden rounded-3xl py-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="h-14 w-[40%] pl-6">Recurso</TableHead>
              <TableHead className="h-14 bg-primary/10 font-semibold text-foreground">
                ModelHub
              </TableHead>
              <TableHead className="h-14 pr-6">Direto nos providers</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ROWS.map((row) => (
              <TableRow key={row.feature}>
                <TableCell className="py-4 pl-6 font-medium whitespace-normal">
                  {row.feature}
                </TableCell>
                <TableCell className="bg-primary/5 py-4 whitespace-normal">
                  <Value value={row.modelhub} highlight />
                </TableCell>
                <TableCell className="py-4 pr-6 whitespace-normal">
                  <Value value={row.direct} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </section>
  );
}

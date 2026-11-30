"use client";

import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Progress } from "@/components/ui/progress";

// ponytail: dados de exemplo determinísticos (sem Math.random, para não divergir no hydration).
const DAYS = 14;
const DAILY = Array.from({ length: DAYS }, (_, i) => {
  const baseline = 0.9 + 0.35 * Math.sin(i / 2) + i * 0.04;
  return {
    day: `${String(i + 1).padStart(2, "0")}/11`,
    baseline: Number(baseline.toFixed(2)),
    custo: Number((baseline * (0.42 + 0.06 * Math.cos(i))).toFixed(2)),
  };
});

const STATS = [
  { label: "Custo total (30 dias)", value: "US$ 7,94" },
  { label: "Economia vs baseline", value: "US$ 11,20" },
  { label: "Tokens totais", value: "3,2 mi" },
  { label: "Requisições", value: "18.420" },
] as const;

const BY_PROVIDER = [
  { name: "Groq", share: 46 },
  { name: "DeepSeek", share: 31 },
  { name: "Mistral", share: 15 },
  { name: "OpenRouter", share: 8 },
] as const;

const CHART_CONFIG = {
  custo: { label: "Com roteamento", color: "var(--color-chart-1)" },
  baseline: { label: "Sem roteamento", color: "var(--color-chart-2)" },
};

/** Prévia do dashboard de uso com os mesmos cards e gráfico do app (dados de exemplo). */
export function DashboardPreview() {
  return (
    <div className="flex flex-col gap-4" role="img" aria-label="Prévia do dashboard de uso e custo">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((stat) => (
          <Card key={stat.label} className="gap-1 py-5">
            <CardHeader className="px-5">
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className="text-2xl">{stat.value}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <CardTitle>Custo diário</CardTitle>
              <CardDescription>Com e sem roteamento automático.</CardDescription>
            </div>
            <Badge variant="outline">Exemplo</Badge>
          </CardHeader>
          <CardContent>
            <ChartContainer config={CHART_CONFIG} className="h-[220px] w-full">
              <AreaChart data={DAILY} margin={{ left: 4, right: 4 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} interval={2} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  dataKey="baseline"
                  type="monotone"
                  stroke="var(--color-baseline)"
                  fill="var(--color-baseline)"
                  fillOpacity={0.12}
                  strokeDasharray="4 4"
                />
                <Area
                  dataKey="custo"
                  type="monotone"
                  stroke="var(--color-custo)"
                  fill="var(--color-custo)"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Custo por provider</CardTitle>
            <CardDescription>Últimos 30 dias.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {BY_PROVIDER.map((item) => (
              <div key={item.name} className="flex flex-col gap-1.5">
                <div className="flex justify-between text-sm">
                  <span>{item.name}</span>
                  <span className="text-muted-foreground tabular-nums">{item.share}%</span>
                </div>
                <Progress value={item.share} className="h-1.5" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

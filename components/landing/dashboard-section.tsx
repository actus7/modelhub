import { DashboardPreview } from "@/components/landing/dashboard-preview";
import { SectionHeading } from "@/components/landing/section-heading";

export function DashboardSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <SectionHeading
        className="landing-reveal"
        align="center"
        title={
          <>
            Cada centavo, <strong>em um painel só.</strong>
          </>
        }
        description="Custo por dia, por modelo e por provider, quanto o roteamento economizou, orçamento e as cotas de cada conta. Sem abrir 10 painéis diferentes."
      />
      <div className="landing-reveal mt-14">
        <DashboardPreview />
      </div>
    </section>
  );
}

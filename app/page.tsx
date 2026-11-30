import { AgentSection } from "@/components/landing/agent-section";
import { ApiSection } from "@/components/landing/api-section";
import { ComparisonSection } from "@/components/landing/comparison-section";
import { CtaSection } from "@/components/landing/cta-section";
import { DashboardSection } from "@/components/landing/dashboard-section";
import { FaqSection } from "@/components/landing/faq-section";
import { Footer } from "@/components/landing/footer";
import { HeroSection } from "@/components/landing/hero-section";
import { getGithubStars } from "@/components/landing/landing-data";
import { Navbar } from "@/components/landing/navbar";
import { OpenSourceSection } from "@/components/landing/open-source-section";
import { ProjectsSection } from "@/components/landing/projects-section";
import { RoutingSection } from "@/components/landing/routing-section";

export default async function HomePage() {
  const stars = await getGithubStars();

  return (
    <div className="flex min-h-svh flex-col">
      <Navbar stars={stars} />
      <main className="flex-1">
        <HeroSection stars={stars} />
        <div id="produto" className="scroll-mt-16">
          <RoutingSection />
          <AgentSection />
          <ProjectsSection />
          <DashboardSection />
        </div>
        <ApiSection />
        <ComparisonSection />
        <OpenSourceSection stars={stars} />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}

import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { SIGN_UP_HREF } from "@/components/landing/auth-buttons";
import { PROVIDER_LABELS } from "@/components/landing/landing-data";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-16">
      <div className="rounded-[2rem] bg-primary px-6 py-24 text-center text-primary-foreground md:px-16 md:py-28">
        <h2 className="mx-auto max-w-2xl text-4xl leading-[1.04] font-light tracking-tighter text-balance sm:text-5xl">
          Troque uma linha.{" "}
          <span className="font-extrabold">Ganhe {PROVIDER_LABELS.length} providers.</span>
        </h2>
        <p className="mt-5 text-lg opacity-80">Gratuito, open-source, sem cartão.</p>
        <Button asChild size="lg" variant="secondary" className="mt-10 rounded-full px-8">
          <Link href={SIGN_UP_HREF}>
            Criar conta grátis <ArrowRightIcon />
          </Link>
        </Button>
        <code className="mt-8 block font-mono text-sm opacity-70">
          base_url=&quot;https://www.modelhub.com.br/v1&quot;
        </code>
      </div>
    </section>
  );
}

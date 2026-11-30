import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { SIGN_UP_HREF } from "@/components/landing/auth-buttons";
import { GITHUB_URL, PROVIDER_LABELS } from "@/components/landing/landing-data";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-20">
      <div className="landing-reveal relative overflow-hidden rounded-[2rem] bg-primary px-6 py-24 text-center text-primary-foreground md:px-16 md:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-primary-foreground/15 blur-3xl"
        />
        <h2 className="relative mx-auto max-w-3xl text-4xl leading-[1.05] font-light tracking-tighter text-balance sm:text-6xl">
          {PROVIDER_LABELS.length} providers. <strong className="font-extrabold">Uma conta.</strong>
        </h2>
        <p className="relative mx-auto mt-5 max-w-xl text-lg opacity-80">
          Crie sua conta em segundos e converse com qualquer modelo agora. Gratuito, sem cartão.
        </p>
        <div className="relative mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" variant="secondary" className="px-8">
            <Link href={SIGN_UP_HREF}>
              Criar conta grátis <ArrowRightIcon />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="ghost"
            className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">
              Ver o código
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

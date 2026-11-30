import { PROVIDER_LABELS } from "@/components/landing/landing-data";

/** Faixa infinita com os providers; a lista é duplicada para o loop não ter emenda. */
export function ProviderMarquee() {
  return (
    <div className="mt-20 border-y bg-background/40 py-6 backdrop-blur">
      <p className="mb-5 text-center text-sm text-muted-foreground">
        {PROVIDER_LABELS.length} providers OpenAI-compatíveis, uma chave só
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className="landing-marquee flex w-max gap-10 pr-10 text-xl font-semibold tracking-tight whitespace-nowrap text-muted-foreground/80 hover:[animation-play-state:paused]">
          {[...PROVIDER_LABELS, ...PROVIDER_LABELS].map((name, i) => (
            <li key={`${name}-${i}`} aria-hidden={i >= PROVIDER_LABELS.length}>
              {name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

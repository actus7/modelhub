import { PROVIDER_LABELS } from "@/components/landing/landing-data";

export function ProvidersSection() {
  return (
    <section id="providers" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24 md:py-32">
      <div className="mb-14 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <h2 className="max-w-lg text-4xl leading-[1.04] font-light tracking-tighter text-balance sm:text-5xl">
          Dos grandes aos <span className="font-extrabold">gateways de nicho.</span>
        </h2>
        <p
          aria-hidden
          className="text-8xl leading-[0.8] font-extrabold tracking-tighter text-primary md:text-[12rem]"
        >
          {PROVIDER_LABELS.length}
        </p>
      </div>

      <ul
        aria-label={`${PROVIDER_LABELS.length} providers suportados`}
        className="group/wall flex flex-wrap text-2xl leading-snug font-light tracking-tight sm:text-3xl lg:text-4xl"
      >
        {PROVIDER_LABELS.map((name) => (
          <li
            key={name}
            className="transition-colors group-hover/wall:text-muted-foreground/40 after:mx-[0.35em] after:text-border after:content-['/'] last:after:content-none hover:text-foreground!"
          >
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}

import { PROVIDERS } from "@/server/providers/definitions";

export interface DemoModel {
  /** ID no formato aceito pela API do ModelHub: `provider/modelo`. */
  id: string;
  provider: string;
}

/** Providers cujo modelo-semente aparece na animação do hero, nesta ordem. */
const DEMO_PROVIDER_IDS = ["groq", "deepseek", "mistral", "googleaistudio", "openrouter"] as const;

export const PROVIDER_LABELS: readonly string[] = PROVIDERS.map((provider) => provider.label);

export const DEMO_MODELS: readonly DemoModel[] = DEMO_PROVIDER_IDS.flatMap((providerId) => {
  const provider = PROVIDERS.find((entry) => entry.id === providerId);
  const seed = provider?.models[0];
  return provider && seed ? [{ id: `${provider.id}/${seed.id}`, provider: provider.label }] : [];
});

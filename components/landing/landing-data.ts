import { PROVIDERS } from "@/server/providers/definitions";

export interface DemoModel {
  /** ID no formato aceito pela API do ModelHub: `provider/modelo`. */
  id: string;
  provider: string;
}

export const GITHUB_REPO = "actus7/modelhub";
export const GITHUB_URL = `https://github.com/${GITHUB_REPO}`;
export const VERCEL_DEPLOY_URL = `https://vercel.com/new/clone?repository-url=${GITHUB_URL}`;
export const SPONSOR_URL = "https://github.com/sponsors/actus7";

export const NAV_LINKS = [
  { href: "#produto", label: "Produto" },
  { href: "#roteamento", label: "Roteamento" },
  { href: "#api", label: "API" },
  { href: "#comparacao", label: "Comparação" },
  { href: "#faq", label: "FAQ" },
] as const;

/** Providers cujo modelo-semente aparece nas animações, nesta ordem. */
const DEMO_PROVIDER_IDS = ["groq", "deepseek", "mistral", "googleaistudio", "openrouter"] as const;

export const PROVIDER_LABELS: readonly string[] = PROVIDERS.map((provider) => provider.label);

export const DEMO_MODELS: readonly DemoModel[] = DEMO_PROVIDER_IDS.flatMap((providerId) => {
  const provider = PROVIDERS.find((entry) => entry.id === providerId);
  const seed = provider?.models[0];
  return provider && seed ? [{ id: `${provider.id}/${seed.id}`, provider: provider.label }] : [];
});

const GITHUB_REVALIDATE_SECONDS = 3600;

/** Estrelas do repositório; `null` se a API do GitHub falhar (o selo some em vez de quebrar). */
export async function getGithubStars(): Promise<number | null> {
  try {
    const response = await fetch(`https://api.github.com/repos/${GITHUB_REPO}`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: GITHUB_REVALIDATE_SECONDS },
    });
    if (!response.ok) return null;
    const data: unknown = await response.json();
    const stars =
      typeof data === "object" && data !== null && "stargazers_count" in data
        ? data.stargazers_count
        : null;
    return typeof stars === "number" ? stars : null;
  } catch {
    return null;
  }
}

export function formatStars(stars: number): string {
  return new Intl.NumberFormat("pt-BR", { notation: "compact" }).format(stars);
}

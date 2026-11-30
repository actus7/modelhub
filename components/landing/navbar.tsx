import Image from "next/image";
import Link from "next/link";

import { AuthButtons } from "@/components/landing/auth-buttons";
import { GithubIcon } from "@/components/landing/github-icon";
import { GITHUB_URL, formatStars } from "@/components/landing/landing-data";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";

const LINKS = [
  { href: "#produto", label: "Produto" },
  { href: "#roteamento", label: "Roteamento" },
  { href: "#api", label: "API" },
  { href: "#comparacao", label: "Comparação" },
  { href: "#faq", label: "FAQ" },
] as const;

export function Navbar({ stars }: { stars: number | null }) {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">
        <Link href="/" className="flex items-center gap-2.5 font-extrabold tracking-tight">
          <Image src="/logo.png" alt="" width={32} height={32} className="size-8 rounded-lg" />
          ModelHub
        </Link>

        <nav aria-label="Seções" className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <Button
              key={link.href}
              asChild
              variant="ghost"
              size="sm"
              className="border-transparent"
            >
              <a href={link.href}>{link.label}</a>
            </Button>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="hidden border-transparent sm:inline-flex"
          >
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="ModelHub no GitHub">
              <GithubIcon />
              {stars !== null && <span className="tabular-nums">{formatStars(stars)}</span>}
            </a>
          </Button>
          <ModeToggle />
          <AuthButtons size="sm" />
        </div>
      </div>
    </header>
  );
}

import Image from "next/image";
import Link from "next/link";

import { AuthButtons } from "@/components/landing/auth-buttons";
import { GithubIcon } from "@/components/landing/github-icon";
import { GITHUB_URL, NAV_LINKS, formatStars } from "@/components/landing/landing-data";
import { MobileNav } from "@/components/landing/mobile-nav";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";

export function Navbar({ stars }: { stars: number | null }) {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 font-extrabold tracking-tight">
          <Image src="/logo.png" alt="" width={32} height={32} className="size-8 rounded-lg" />
          ModelHub
        </Link>

        <nav aria-label="Seções" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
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

        <div className="flex items-center gap-1 sm:gap-1.5">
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
          <div className="hidden sm:block">
            <ModeToggle />
          </div>
          <AuthButtons size="sm" />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

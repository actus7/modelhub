import Link from "next/link";
import { ActivityIcon } from "lucide-react";

import { AuthButtons } from "@/components/landing/auth-buttons";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5 font-extrabold tracking-tight">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <ActivityIcon className="size-4" />
          </span>
          ModelHub
        </Link>

        <nav aria-label="Principal" className="flex items-center gap-1">
          <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
            <a href="#como-funciona">Como funciona</a>
          </Button>
          <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
            <a href="#providers">Providers</a>
          </Button>
          <ModeToggle />
          <AuthButtons size="sm" />
        </nav>
      </div>
    </header>
  );
}

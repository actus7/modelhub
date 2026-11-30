"use client";

import { useState } from "react";
import { MenuIcon } from "lucide-react";

import { GithubIcon } from "@/components/landing/github-icon";
import { GITHUB_URL, NAV_LINKS } from "@/components/landing/landing-data";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

/** Menu de seções para telas abaixo de `lg`, onde a navegação do header fica oculta. */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        aria-label="Abrir menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <MenuIcon />
      </Button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-72">
          <SheetHeader>
            <SheetTitle>ModelHub</SheetTitle>
            <SheetDescription className="sr-only">Seções da página</SheetDescription>
          </SheetHeader>
          <nav aria-label="Seções" className="flex flex-col gap-1 px-4">
            {NAV_LINKS.map((link) => (
              <Button
                key={link.href}
                asChild
                variant="ghost"
                className="justify-start text-base"
                onClick={close}
              >
                <a href={link.href}>{link.label}</a>
              </Button>
            ))}
            <Button asChild variant="outline" className="mt-4 justify-start" onClick={close}>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                <GithubIcon /> GitHub
              </a>
            </Button>
          </nav>
          <div className="mt-auto flex items-center justify-between border-t p-4 text-sm text-muted-foreground sm:hidden">
            Tema
            <ModeToggle />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

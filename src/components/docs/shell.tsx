"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconMenu2, IconX, IconBrandGithub } from "@tabler/icons-react";
import { byGroup, GROUP_ORDER } from "@/lib/registry";
import { ThemeToggle } from "./theme-toggle";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";

const REPO = "https://github.com/THJ-Security/thj-ui";

function Nav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const groups = byGroup();
  return (
    <nav className="flex flex-col gap-6 py-6 text-[13px]">
      <div className="flex flex-col gap-1">
        <NavLink href="/" active={pathname === "/"} onNavigate={onNavigate}>Overview</NavLink>
        <NavLink href="/theming" active={pathname === "/theming"} onNavigate={onNavigate}>Theming</NavLink>
        <NavLink href="/install" active={pathname === "/install"} onNavigate={onNavigate}>Installation</NavLink>
      </div>
      {GROUP_ORDER.map((g) => (
        <div key={g} className="flex flex-col gap-1">
          <div className="meta px-3 pb-1">{g}</div>
          {groups[g].map((e) => {
            const href = `/components/${e.slug}`;
            return (
              <NavLink key={e.slug} href={href} active={pathname === href} onNavigate={onNavigate}>
                {e.title}
              </NavLink>
            );
          })}
        </div>
      ))}
    </nav>
  );
}

function NavLink({
  href, active, children, onNavigate,
}: { href: string; active: boolean; children: React.ReactNode; onNavigate?: () => void }) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={cn(
        "rounded-lg px-3 py-1.5 font-medium transition-colors",
        active ? "bg-glass-strong text-paper-strong" : "text-paper-dim hover:bg-glass hover:text-paper-strong",
      )}
    >
      {children}
    </Link>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="relative z-10 min-h-screen">
      <header className="sticky top-0 z-30 border-b border-bar-border bg-bar backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[1500px] items-center gap-3 px-4 lg:px-6">
          <button
            type="button"
            className="btn-sm lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <IconX /> : <IconMenu2 />}
          </button>
          <Link href="/" className="flex items-center gap-2.5">
            <Logo className="h-6 w-6 text-paper-strong" />
            <span className="font-display text-[16px] text-paper-strong">THJ UI</span>
            <span className="pill">v0.1</span>
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <a href={REPO} target="_blank" rel="noreferrer" className="btn-sm">
              <IconBrandGithub />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1500px] px-4 lg:px-6">
        <aside className="hidden w-60 shrink-0 lg:block">
          <div className="sticky top-14 max-h-[calc(100vh-3.5rem)] overflow-y-auto scroll-soft pr-3">
            <Nav />
          </div>
        </aside>

        {open && (
          <div className="fixed inset-0 top-14 z-20 bg-black/60 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)}>
            <div className="h-full w-64 overflow-y-auto border-r border-rule bg-ink-1 px-4" onClick={(e) => e.stopPropagation()}>
              <Nav onNavigate={() => setOpen(false)} />
            </div>
          </div>
        )}

        <main className="min-w-0 flex-1 py-8 lg:pl-8">{children}</main>
      </div>
    </div>
  );
}

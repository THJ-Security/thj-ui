import type { Metadata } from "next";
import { CodeBlock } from "@/components/docs/code-block";

export const metadata: Metadata = { title: "Installation" };

export default function InstallPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-10">
      <header className="space-y-2">
        <div className="meta">Getting started</div>
        <h1 className="font-display text-3xl text-paper-strong">Installation</h1>
        <p className="text-[15px] text-paper-dim">
          THJ UI is a copy-in registry, not an installed package. Each app keeps its own copy of a
          component and its own lockfile, which is why the three THJ frontends can sit on different
          Tailwind majors without conflict.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="font-display text-lg text-paper-strong">1. Tokens and Tailwind</h2>
        <p className="text-[14px] text-paper-dim">
          The components read CSS-variable tokens. Copy the token block from the Theming page into your
          global stylesheet. Then map the token names to utilities.
        </p>
        <p className="text-[13px] text-paper-faint">Tailwind v3 (config file):</p>
        <CodeBlock
          code={`// tailwind.config.js -> theme.extend.colors
ink: { DEFAULT: "var(--ink)", 1: "var(--ink-1)", 2: "var(--ink-2)", 3: "var(--ink-3)", 4: "var(--ink-4)" },
paper: { DEFAULT: "var(--paper)", strong: "var(--paper-strong)", dim: "var(--paper-dim)", faint: "var(--paper-faint)" },
signal: { DEFAULT: "var(--signal)", soft: "var(--signal-soft)" },
glass: { DEFAULT: "var(--glass)", strong: "var(--glass-strong)", hover: "var(--glass-hover)", border: "var(--glass-border)" },
// plus rule, amber, sage, stone, bar, seg and the shadcn hsl bridge (border, ring, background, ...)`}
        />
        <p className="text-[13px] text-paper-faint">Tailwind v4 (globals.css):</p>
        <CodeBlock
          code={`@theme inline {
  --color-ink: var(--ink);
  --color-paper: var(--paper);
  --color-paper-strong: var(--paper-strong);
  --color-signal: var(--signal);
  --color-glass: var(--glass);
  /* ...one --color-* per token name... */
}`}
        />
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg text-paper-strong">2. The cn helper</h2>
        <CodeBlock code={`npx shadcn@latest add https://ui.thjsecurity.tech/r/utils.json`} />
        <p className="text-[13px] text-paper-faint">
          Or add it by hand: <span className="mono">lib/utils.ts</span> exporting{" "}
          <span className="mono">cn()</span> over clsx and tailwind-merge.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg text-paper-strong">3. Add components</h2>
        <CodeBlock code={`npx shadcn@latest add https://ui.thjsecurity.tech/r/button.json https://ui.thjsecurity.tech/r/card.json`} />
        <p className="text-[14px] text-paper-dim">
          Each item lands in <span className="mono">components/ui</span> and pulls its registry and npm
          dependencies. From then on the file is yours to edit.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg text-paper-strong">Fonts</h2>
        <p className="text-[14px] text-paper-dim">
          Nunito for body, Nunito Sans for display, IBM Plex Mono for numbers and eyebrows. Wire them
          through <span className="mono">@fontsource</span> into{" "}
          <span className="mono">--font-body</span>, <span className="mono">--font-display</span> and{" "}
          <span className="mono">--font-mono-stack</span>.
        </p>
      </section>
    </article>
  );
}

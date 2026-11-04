import type { Metadata } from "next";
import { CodeBlock } from "@/components/docs/code-block";

export const metadata: Metadata = { title: "Theming" };

const SURFACES = ["--ink", "--ink-1", "--ink-2", "--ink-3", "--ink-4"];
const CONTENT = ["--paper-strong", "--paper", "--paper-dim", "--paper-faint", "--rule", "--rule-hot"];
const SEVERITY = ["--signal", "--amber", "--sage", "--stone"];

function Swatch({ token }: { token: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-glass-border">
      <div className="h-14 w-full" style={{ background: `var(${token})` }} />
      <div className="mono bg-ink-1 px-2 py-1 text-[11px] text-paper-dim">{token}</div>
    </div>
  );
}

function Row({ title, tokens }: { title: string; tokens: string[] }) {
  return (
    <div className="space-y-2">
      <div className="meta">{title}</div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {tokens.map((t) => <Swatch key={t} token={t} />)}
      </div>
    </div>
  );
}

export default function ThemingPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-10">
      <header className="space-y-2">
        <div className="meta">Design tokens</div>
        <h1 className="font-display text-3xl text-paper-strong">Theming</h1>
        <p className="text-[15px] text-paper-dim">
          Every colour is a CSS variable. The dark console language is the default; light is the same
          components with a swapped token set under <span className="mono">:root[data-theme=&quot;light&quot;]</span>.
          Use the toggle in the top bar to see any swatch or component flip.
        </p>
      </header>

      <section className="card space-y-2 p-5">
        <h2 className="font-display text-lg text-paper-strong">The one rule</h2>
        <p className="text-[14px] text-paper-dim">
          Colour carries severity, never category. Neutral ink and paper are the default for all
          structure and text. A colour appears only when it means something a user must act on: in use,
          stale, fresh, the primary action. If you cannot name the severity a colour communicates,
          remove it.
        </p>
      </section>

      <Row title="Surfaces" tokens={SURFACES} />
      <Row title="Content and rules" tokens={CONTENT} />
      <Row title="Severity" tokens={SEVERITY} />

      <section className="space-y-3">
        <div className="meta">Switching theme</div>
        <CodeBlock
          code={`// dark is the default (no attribute)
document.documentElement.removeAttribute("data-theme");

// light swaps the token set
document.documentElement.setAttribute("data-theme", "light");`}
        />
      </section>
    </article>
  );
}

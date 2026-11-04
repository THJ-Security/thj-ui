import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { ENTRIES, byGroup, GROUP_ORDER } from "@/lib/registry";
import { CodeBlock } from "@/components/docs/code-block";

export default function Home() {
  const groups = byGroup();
  return (
    <div className="mx-auto max-w-3xl space-y-12">
      <header className="space-y-4">
        <div className="meta">THJ Security design system</div>
        <h1 className="font-display text-4xl leading-tight text-paper-strong">
          The components behind every THJ frontend.
        </h1>
        <p className="text-[15px] leading-relaxed text-paper-dim">
          One dark, restrained, system-design language: ink canvas, frosted glass panels, a single
          crimson accent, colour reserved for severity. Copy a component into your app and own the
          code. Light theme is a token swap, not a second library.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link href="/install" className="btn btn-dark">Get started <IconArrowRight /></Link>
          <Link href="/components/button" className="btn">Browse components</Link>
        </div>
      </header>

      <section className="space-y-3">
        <div className="meta">Add a component</div>
        <CodeBlock code={`npx shadcn@latest add https://ui.thjsecurity.tech/r/button.json`} />
        <p className="text-[13px] text-paper-faint">
          The registry is shadcn-compatible, so the standard CLI pulls a component and its token
          dependencies straight into your app. No package to install, no version lockstep.
        </p>
      </section>

      <section className="space-y-5">
        <div className="meta">{ENTRIES.length} components</div>
        <div className="space-y-8">
          {GROUP_ORDER.map((g) => (
            <div key={g} className="space-y-3">
              <h2 className="font-display text-lg text-paper-strong">{g}</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {groups[g].map((e) => (
                  <Link
                    key={e.slug}
                    href={`/components/${e.slug}`}
                    className="card card-hover group flex flex-col gap-1 p-4"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[14px] font-semibold text-paper-strong">{e.title}</span>
                      {!e.demo && <span className="pill">registry</span>}
                    </div>
                    <span className="text-[13px] text-paper-dim">{e.blurb}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

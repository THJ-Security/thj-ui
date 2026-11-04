import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ENTRIES, getEntry } from "@/lib/registry";
import { Preview } from "@/components/docs/preview";
import { DemoMount } from "@/components/docs/demo-mount";
import { CodeBlock } from "@/components/docs/code-block";

export function generateStaticParams() {
  return ENTRIES.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const e = getEntry(slug);
  return e ? { title: e.title, description: e.blurb } : {};
}

function readSource(slug: string): string {
  try {
    const p = path.join(process.cwd(), "src", "components", "ui", `${slug}.tsx`);
    return fs.readFileSync(p, "utf8");
  } catch {
    return "";
  }
}

export default async function ComponentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = getEntry(slug);
  if (!e) notFound();

  const source = readSource(slug);
  const install = `npx shadcn@latest add https://ui.thjsecurity.tech/r/${slug}.json`;
  const deps = [...e.deps, ...e.registryDeps.filter((d) => d !== "utils").map((d) => `(registry) ${d}`)];

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-2">
        <div className="meta">{e.group}</div>
        <h1 className="font-display text-3xl text-paper-strong">{e.title}</h1>
        <p className="text-[15px] text-paper-dim">{e.blurb}</p>
      </header>

      <section className="space-y-3">
        <div className="meta">Preview</div>
        <Preview>
          <DemoMount slug={slug} />
        </Preview>
      </section>

      <section className="space-y-3">
        <div className="meta">Install</div>
        <CodeBlock code={install} />
        <p className="text-[13px] text-paper-faint">
          Pulls the component into <span className="mono">components/ui/{slug}.tsx</span> and its token
          dependencies. The app owns the copy from then on.
        </p>
      </section>

      {deps.length > 0 && (
        <section className="space-y-3">
          <div className="meta">Dependencies</div>
          <div className="flex flex-wrap gap-2">
            {deps.map((d) => (
              <span key={d} className="pill">{d}</span>
            ))}
          </div>
        </section>
      )}

      {source && (
        <section className="space-y-3">
          <div className="meta">Source</div>
          <CodeBlock code={source} />
        </section>
      )}
    </article>
  );
}

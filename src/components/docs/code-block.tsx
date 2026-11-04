"use client";

import * as React from "react";
import { IconCheck, IconCopy } from "@tabler/icons-react";

export function CopyButton({ text }: { text: string }) {
  const [done, setDone] = React.useState(false);
  return (
    <button
      type="button"
      className="btn-sm absolute right-2 top-2"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1400);
        } catch {}
      }}
      aria-label="Copy"
    >
      {done ? <IconCheck /> : <IconCopy />}
    </button>
  );
}

export function CodeBlock({ code, label }: { code: string; label?: string }) {
  return (
    <div className="relative">
      {label && <div className="meta mb-2">{label}</div>}
      <div className="relative overflow-x-auto rounded-xl border border-glass-border bg-ink-1">
        <CopyButton text={code} />
        <pre className="code scroll-soft overflow-x-auto p-4 pr-16">
          <code className="mono text-[12.5px] leading-relaxed">{code}</code>
        </pre>
      </div>
    </div>
  );
}

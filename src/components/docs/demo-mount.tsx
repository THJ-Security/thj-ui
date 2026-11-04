"use client";

import { DEMOS } from "@/components/demos";

export function DemoMount({ slug }: { slug: string }) {
  const Demo = DEMOS[slug];
  if (!Demo) {
    return <span className="meta">Live demo coming - the component is in the registry below.</span>;
  }
  return <Demo />;
}

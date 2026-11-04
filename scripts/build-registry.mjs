// Build the shadcn-compatible registry into public/r/*.json from the component
// files in src/components/ui. Cross-item dependencies are emitted as absolute
// URLs so `npx shadcn@latest add https://ui.thjsecurity.tech/r/<name>.json`
// resolves the whole graph with no registry configuration in the consuming app.
//
// Keep the META map below in step with src/lib/registry.ts.

import fs from "node:fs";
import path from "node:path";

const BASE = "https://ui.thjsecurity.tech/r";
const ROOT = process.cwd();
const UI = path.join(ROOT, "src", "components", "ui");
const OUT = path.join(ROOT, "public", "r");

// slug -> { deps (npm), reg (other registry item names) }
const META = {
  button: { deps: ["@radix-ui/react-slot", "class-variance-authority"], reg: [] },
  input: { deps: [], reg: [] },
  label: { deps: ["@radix-ui/react-label"], reg: [] },
  field: { deps: [], reg: ["label", "select"] },
  select: { deps: ["@radix-ui/react-select", "@tabler/icons-react"], reg: [] },
  checkbox: { deps: ["@radix-ui/react-checkbox", "@tabler/icons-react"], reg: [] },
  switch: { deps: ["@radix-ui/react-switch"], reg: [] },
  "multi-select-filter": { deps: ["@tabler/icons-react"], reg: ["badge", "button", "checkbox", "popover"] },
  badge: { deps: ["class-variance-authority"], reg: [] },
  card: { deps: [], reg: [] },
  "section-card": { deps: [], reg: ["card"] },
  table: { deps: [], reg: [] },
  avatar: { deps: ["@radix-ui/react-avatar"], reg: [] },
  progress: { deps: ["@radix-ui/react-progress"], reg: [] },
  "score-bar": { deps: [], reg: [] },
  "bar-list": { deps: [], reg: [] },
  separator: { deps: ["@radix-ui/react-separator"], reg: [] },
  skeleton: { deps: [], reg: [] },
  dialog: { deps: ["@radix-ui/react-dialog", "@tabler/icons-react"], reg: [] },
  "alert-dialog": { deps: ["@radix-ui/react-alert-dialog"], reg: ["button"] },
  tooltip: { deps: ["@radix-ui/react-tooltip"], reg: [] },
  popover: { deps: ["@radix-ui/react-popover"], reg: [] },
  "dropdown-menu": { deps: ["@radix-ui/react-dropdown-menu", "@tabler/icons-react"], reg: [] },
  tabs: { deps: ["@radix-ui/react-tabs"], reg: [] },
  "split-pane": { deps: [], reg: [] },
  "scroll-top": { deps: ["@tabler/icons-react"], reg: [] },
};

function regUrl(name) {
  return `${BASE}/${name}.json`;
}

fs.mkdirSync(OUT, { recursive: true });

// The shared cn() helper, its own registry item.
const utilsContent = fs.readFileSync(path.join(ROOT, "src", "lib", "utils.ts"), "utf8");
const utilsItem = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "utils",
  type: "registry:lib",
  dependencies: ["clsx", "tailwind-merge"],
  files: [{ path: "lib/utils.ts", type: "registry:lib", target: "lib/utils.ts", content: utilsContent }],
};
fs.writeFileSync(path.join(OUT, "utils.json"), JSON.stringify(utilsItem, null, 2));

const index = [{ name: "utils", type: "registry:lib" }];
let built = 0;

for (const [slug, m] of Object.entries(META)) {
  const file = path.join(UI, `${slug}.tsx`);
  if (!fs.existsSync(file)) {
    console.warn(`skip ${slug}: no file`);
    continue;
  }
  const content = fs.readFileSync(file, "utf8");
  const registryDependencies = [regUrl("utils"), ...m.reg.map(regUrl)];
  const item = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: slug,
    type: "registry:ui",
    dependencies: m.deps,
    registryDependencies,
    files: [{ path: `ui/${slug}.tsx`, type: "registry:ui", target: `components/ui/${slug}.tsx`, content }],
  };
  fs.writeFileSync(path.join(OUT, `${slug}.json`), JSON.stringify(item, null, 2));
  index.push({ name: slug, type: "registry:ui" });
  built++;
}

// A simple index for humans and tooling.
fs.writeFileSync(
  path.join(OUT, "index.json"),
  JSON.stringify({ name: "thj-ui", homepage: "https://ui.thjsecurity.tech", items: index }, null, 2),
);

console.log(`registry built: ${built} components + utils -> public/r/`);

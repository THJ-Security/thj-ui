// The single source of truth for the component catalogue: it drives the docs
// navigation, the per-component pages, and the shadcn-compatible registry built
// into public/r/*.json. Keep an entry here in step with the file in
// components/ui and the demo in components/demos.

export type Group =
  | "Actions"
  | "Inputs"
  | "Data display"
  | "Feedback"
  | "Layout";

export interface Entry {
  /** file name without extension, and the registry item name */
  slug: string;
  /** display name in the docs */
  title: string;
  group: Group;
  /** one line, data only, no marketing */
  blurb: string;
  /** npm packages the component imports, beyond react and the tokens */
  deps: string[];
  /** other registry items it needs (always includes "utils") */
  registryDeps: string[];
  /** true once a live demo exists in components/demos */
  demo: boolean;
}

export const ENTRIES: Entry[] = [
  // Actions
  { slug: "button", title: "Button", group: "Actions", demo: true,
    blurb: "Dark, glass, crimson and ghost variants in four sizes.",
    deps: ["@radix-ui/react-slot", "class-variance-authority"], registryDeps: ["utils"] },

  // Inputs
  { slug: "input", title: "Input", group: "Inputs", demo: true,
    blurb: "Single-line field on the glass surface.", deps: [], registryDeps: ["utils"] },
  { slug: "label", title: "Label", group: "Inputs", demo: true,
    blurb: "Form label bound to a control.", deps: ["@radix-ui/react-label"], registryDeps: ["utils"] },
  { slug: "field", title: "Field", group: "Inputs", demo: true,
    blurb: "Label, control and hint composed as one row.", deps: [], registryDeps: ["utils", "label", "select"] },
  { slug: "select", title: "Select", group: "Inputs", demo: true,
    blurb: "Styled dropdown. Never a native select.", deps: ["@radix-ui/react-select", "@tabler/icons-react"], registryDeps: ["utils"] },
  { slug: "checkbox", title: "Checkbox", group: "Inputs", demo: true,
    blurb: "Square check with the crimson fill.", deps: ["@radix-ui/react-checkbox", "@tabler/icons-react"], registryDeps: ["utils"] },
  { slug: "switch", title: "Switch", group: "Inputs", demo: true,
    blurb: "On and off toggle.", deps: ["@radix-ui/react-switch"], registryDeps: ["utils"] },
  { slug: "multi-select-filter", title: "Multi-select filter", group: "Inputs", demo: false,
    blurb: "Popover checklist for filtering a column.", deps: ["@tabler/icons-react"], registryDeps: ["utils", "badge", "button", "checkbox", "popover"] },

  // Data display
  { slug: "badge", title: "Badge", group: "Data display", demo: true,
    blurb: "Mono small-caps status pill. Colour is severity.", deps: ["class-variance-authority"], registryDeps: ["utils"] },
  { slug: "card", title: "Card", group: "Data display", demo: true,
    blurb: "Frosted glass panel with a hairline.", deps: [], registryDeps: ["utils"] },
  { slug: "section-card", title: "Section card", group: "Data display", demo: false,
    blurb: "Card with an eyebrow header and body.", deps: [], registryDeps: ["utils", "card"] },
  { slug: "table", title: "Table", group: "Data display", demo: true,
    blurb: "Dense data table with mono numeric columns.", deps: [], registryDeps: ["utils"] },
  { slug: "avatar", title: "Avatar", group: "Data display", demo: true,
    blurb: "Initials hashed to one of eight identity colours.", deps: ["@radix-ui/react-avatar"], registryDeps: ["utils"] },
  { slug: "progress", title: "Progress", group: "Data display", demo: true,
    blurb: "Determinate bar.", deps: ["@radix-ui/react-progress"], registryDeps: ["utils"] },
  { slug: "score-bar", title: "Score bar", group: "Data display", demo: false,
    blurb: "Labelled meter for a 0-100 score.", deps: [], registryDeps: ["utils"] },
  { slug: "bar-list", title: "Bar list", group: "Data display", demo: false,
    blurb: "Ranked list of values as proportional bars.", deps: [], registryDeps: ["utils"] },
  { slug: "separator", title: "Separator", group: "Data display", demo: true,
    blurb: "Hairline divider, horizontal or vertical.", deps: ["@radix-ui/react-separator"], registryDeps: ["utils"] },
  { slug: "skeleton", title: "Skeleton", group: "Data display", demo: true,
    blurb: "Shimmer placeholder while content loads.", deps: [], registryDeps: ["utils"] },

  // Feedback
  { slug: "dialog", title: "Dialog", group: "Feedback", demo: true,
    blurb: "Modal over a blurred scrim.", deps: ["@radix-ui/react-dialog", "@tabler/icons-react"], registryDeps: ["utils"] },
  { slug: "alert-dialog", title: "Alert dialog", group: "Feedback", demo: false,
    blurb: "Confirm or cancel a consequential action.", deps: ["@radix-ui/react-alert-dialog"], registryDeps: ["utils", "button"] },
  { slug: "tooltip", title: "Tooltip", group: "Feedback", demo: true,
    blurb: "Hint on hover and keyboard focus.", deps: ["@radix-ui/react-tooltip"], registryDeps: ["utils"] },
  { slug: "popover", title: "Popover", group: "Feedback", demo: true,
    blurb: "Floating panel anchored to a trigger.", deps: ["@radix-ui/react-popover"], registryDeps: ["utils"] },
  { slug: "dropdown-menu", title: "Dropdown menu", group: "Feedback", demo: true,
    blurb: "Menu of actions from a trigger.", deps: ["@radix-ui/react-dropdown-menu", "@tabler/icons-react"], registryDeps: ["utils"] },

  // Layout
  { slug: "tabs", title: "Tabs", group: "Layout", demo: true,
    blurb: "Pill-in-pill tabbed surface.", deps: ["@radix-ui/react-tabs"], registryDeps: ["utils"] },
  { slug: "split-pane", title: "Split pane", group: "Layout", demo: false,
    blurb: "Resizable two-pane layout with a draggable rule.", deps: [], registryDeps: ["utils"] },
  { slug: "scroll-top", title: "Scroll to top", group: "Layout", demo: false,
    blurb: "Button that appears after scrolling down.", deps: ["@tabler/icons-react"], registryDeps: ["utils"] },
];

export const GROUP_ORDER: Group[] = ["Actions", "Inputs", "Data display", "Feedback", "Layout"];

export function byGroup(): Record<Group, Entry[]> {
  const out = {} as Record<Group, Entry[]>;
  for (const g of GROUP_ORDER) out[g] = [];
  for (const e of ENTRIES) out[e.group].push(e);
  return out;
}

export function getEntry(slug: string): Entry | undefined {
  return ENTRIES.find((e) => e.slug === slug);
}

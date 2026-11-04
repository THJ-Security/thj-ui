/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      // The console palette (globals.css). RGB channels so the alpha modifier
      // works: bg-bar/85, text-paper/60.
      colors: {
        // theme-following (globals.css :root and :root[data-theme="light"]);
        // no alpha modifier on these, the glass tokens carry translucency
        ink: {
          DEFAULT: "var(--ink)",
          1: "var(--ink-1)",
          2: "var(--ink-2)",
          3: "var(--ink-3)",
          4: "var(--ink-4)",
        },
        // the bar: ink in the dark theme, white in the light (globals.css)
        bar: {
          DEFAULT: "var(--bar-bg)",
          solid: "var(--bar-bg-solid)",
          fg: "var(--bar-fg)",
          dim: "var(--bar-dim)",
          faint: "var(--bar-faint)",
          glass: "var(--bar-glass)",
          "glass-strong": "var(--bar-glass-strong)",
          border: "var(--bar-border)",
          edge: "var(--bar-edge)",
        },
        seg: {
          active: "var(--seg-active)",
          "active-fg": "var(--seg-active-fg)",
        },
        paper: {
          DEFAULT: "var(--paper)",
          strong: "var(--paper-strong)",
          dim: "var(--paper-dim)",
          faint: "var(--paper-faint)",
        },
        rule: {
          DEFAULT: "var(--rule)",
          hot: "var(--rule-hot)",
        },
        glass: {
          DEFAULT: "var(--glass)",
          strong: "var(--glass-strong)",
          hover: "var(--glass-hover)",
          border: "var(--glass-border)",
        },
        signal: { DEFAULT: "var(--signal)", soft: "var(--signal-soft)" },
        "authority-strong": "var(--authority-strong)",
        amber: { DEFAULT: "var(--amber)", soft: "var(--amber-soft)" },
        sage: { DEFAULT: "var(--sage)", soft: "var(--sage-soft)" },
        stone: { DEFAULT: "var(--stone)", soft: "var(--stone-soft)" },

        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sev: {
          critical: "hsl(var(--sev-critical) / <alpha-value>)",
          high: "hsl(var(--sev-high) / <alpha-value>)",
          medium: "hsl(var(--sev-medium) / <alpha-value>)",
          low: "hsl(var(--sev-low) / <alpha-value>)",
          info: "hsl(var(--sev-info) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)"],
        display: ["var(--font-display)"],
        mono: ["var(--font-mono-stack)"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        card: "inset 0 1px 0 0 rgba(255, 255, 255, 0.06), 0 24px 60px -32px rgba(0, 0, 0, 0.7)",
        "card-lg": "0 24px 60px -24px rgba(0, 0, 0, 0.7)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

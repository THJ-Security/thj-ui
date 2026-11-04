import type { Metadata, Viewport } from "next";
import "@fontsource-variable/nunito";
import "@fontsource-variable/nunito-sans";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/600.css";
import "./globals.css";
import { Shell } from "@/components/docs/shell";

const TITLE = "THJ UI";
const DESC = "The shared component library and design tokens behind THJ Security's frontends.";

export const metadata: Metadata = {
  title: { default: TITLE, template: "%s | THJ UI" },
  description: DESC,
  metadataBase: new URL("https://ui.thjsecurity.tech"),
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: "https://ui.thjsecurity.tech",
    siteName: TITLE,
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og.png"] },
};

export const viewport: Viewport = {
  themeColor: "#0a0c10",
  width: "device-width",
  initialScale: 1,
};

// Apply the persisted theme before first paint so there is no flash. Default is
// the dark console language; "light" is the only other value and swaps the tokens.
const THEME_BOOT = `(function(){try{var t=localStorage.getItem("thj-ui-theme");if(t==="light")document.documentElement.setAttribute("data-theme","light");}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
      </head>
      <body className="min-h-screen bg-ink text-paper font-sans antialiased">
        <div className="gate-field" aria-hidden>
          <div className="gate-grid" />
        </div>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}

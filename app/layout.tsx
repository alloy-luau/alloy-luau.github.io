import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";

import GlassLens from "@/components/GlassLens";
import LensFilter from "@/components/LensFilter";
import Nav from "@/components/Nav";
import { SITE } from "@/lib/content";

import "./globals.css";

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-plex",
});
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains" });

const TITLE = "Alloy · A strict superset of Luau";
const DESCRIPTION =
  "Alloy is a strict superset of Luau. It adds structs, enums, traits, pattern matching, safe access, async functions, and typed remotes, and it compiles each file to Luau on the same lines.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: TITLE,
    template: "%s · Alloy",
  },
  description: DESCRIPTION,
  applicationName: "Alloy",
  keywords: [
    "Alloy",
    "Alloy language",
    "Luau",
    "Luau superset",
    "Luau compiler",
    "Luau types",
    "strict Luau",
    "Roblox",
    "Roblox scripting",
    "Roblox language",
    "Luau structs",
    "Luau enums",
    "Luau pattern matching",
    "Luau traits",
    "Luau async",
    "typed remotes",
    "Rojo",
    "luau-lsp",
    "language server",
    "VS Code extension",
    "compile to Luau",
    "line preserving compiler",
  ],
  authors: [{ name: "Alloy", url: SITE }],
  creator: "Alloy",
  publisher: "Alloy",
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "Alloy",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/alloy-embed-banner.png",
        width: 1200,
        height: 630,
        alt: "Alloy, a strict superset of Luau that compiles to Luau on the same lines",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/alloy-embed-banner.png"],
  },
  icons: {
    icon: [{ url: "/icon.png", sizes: "512x512", type: "image/png" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

/** The embed color a link takes in Discord, Slack, and the like: the
 *  brand purple. */
export const viewport: Viewport = {
  themeColor: "#7a58e0",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${plex.variable} ${mono.variable}`}>
      <body>
        <LensFilter />
        <GlassLens />
        <Nav />
        {children}
      </body>
    </html>
  );
}

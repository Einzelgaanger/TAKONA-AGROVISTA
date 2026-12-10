import type { Metadata, Viewport } from "next";
import PwaRegister from "@/components/PwaRegister";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://takonaagrovista.com";

export const viewport: Viewport = {
  themeColor: "#047857",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Takona Agrovista Limited | Fresh Kenyan Herbs & Produce Exports",
    template: "%s | Takona Agrovista Limited",
  },
  description:
    "Premium Kenyan fresh herbs, chillies, and avocados exported directly from Nairobi to the Middle East & global markets with end-to-end cold-chain air freight.",
  applicationName: "Takona Agrovista",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Takona",
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "/",
    siteName: "Takona Agrovista Limited",
    title: "Takona Agrovista Limited | Fresh Kenyan Herbs & Produce Exports",
    description:
      "Farm-fresh Kenyan basil, rosemary, thyme, oregano, chives, chillies, and avocados — harvested, graded, and air-freighted with precision.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Takona Agrovista Limited | Fresh Kenyan Herbs & Produce Exports",
    description:
      "Farm-fresh Kenyan herbs & horticultural produce delivered by air to international markets.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Fonts are loaded via stylesheet (not next/font) so the Render build does not need Google Fonts at build time */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#fafbf8] text-slate-900 font-sans">
        <PwaRegister />
        {children}
      </body>
    </html>
  );
}

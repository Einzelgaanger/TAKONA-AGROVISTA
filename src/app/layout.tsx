import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Takona Agrovista Limited | Fresh Kenyan Herbs & Produce Exports",
  description:
    "Premium Kenyan fresh herbs, chillies, and avocados exported directly from farm to international markets with strict cold-chain logistics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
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
        {children}
      </body>
    </html>
  );
}

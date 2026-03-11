import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Consequence Simulator — See Your Future Before You Decide",
  description:
    "A powerful AI-driven simulation engine that models 10 distinct future scenarios for any life decision — exploring emotional, financial, social, and growth impacts.",
  keywords: ["decision simulator", "AI", "future scenario", "life decisions", "consequence"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <main className="relative z-10">{children}</main>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import { Space_Grotesk, IBM_Plex_Mono, Inter } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: {
    default: "Pacific Bots — Robotics, Automation & Applied Intelligence",
    template: "%s | Pacific Bots",
  },
  description:
    "A research-driven robotics lab building calm, reliable autonomous systems — publishing practical tutorials, engineering case studies, and applied AI research.",
  keywords: [
    "robotics",
    "automation",
    "applied AI",
    "autonomous systems",
    "Pacific Bots",
    "robotics tutorials",
    "engineering case studies",
  ],
  openGraph: {
    title: "Pacific Bots — Robotics, Automation & Applied Intelligence",
    description:
      "Research-driven robotics lab documenting autonomous systems, applied AI workflows, and real-world engineering case studies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
      >
        {children}
      </body>
    </html>
  );
}

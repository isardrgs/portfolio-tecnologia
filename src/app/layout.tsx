import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Space_Grotesk,
  Silkscreen,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/AppProviders";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const silkscreen = Silkscreen({
  variable: "--font-silkscreen",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata: Metadata = {
  title: "Isabelle (@isardrgs) · Portfolio",
  description:
    "Portfólio de Isabelle — Estudante de Ciência da Computação, Desenvolvedora Full-Stack focada em Dados e IA.",
  icons: {
    icon: [
      {
        url: `${basePath}/logos/logo-vinho.svg`,
        type: "image/svg+xml",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: `${basePath}/logos/logo-rosa.svg`,
        type: "image/svg+xml",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    shortcut: `${basePath}/logos/logo-vinho.svg`,
    apple: `${basePath}/logos/logo-vinho.svg`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt"
      suppressHydrationWarning
      className={`${jakarta.variable} ${spaceGrotesk.variable} ${silkscreen.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-page text-ink selection:bg-rosa selection:text-vinho dark:selection:bg-lima dark:selection:text-[#230D1A]">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}

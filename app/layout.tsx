import type { Metadata } from "next";
import localFont from "next/font/local";
import { ModelProvider } from "@/context/model-context";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "The Council - Multi-Model AI Synthesis",
  description:
    "Query multiple top-tier AI models simultaneously and receive synthesized insights from collective intelligence.",
  keywords: [
    "AI",
    "ChatGPT",
    "Claude",
    "Gemini",
    "Grok",
    "Multi-model",
    "Synthesis",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <ModelProvider>{children}</ModelProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});
const body = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rohitbelagali.com"),
  title: {
    default: "Rohit Girish Belagali — Software & Machine Learning Engineer",
    template: "%s — Rohit Girish Belagali",
  },
  description:
    "Rohit Girish Belagali — Software & Machine Learning Engineer. Specializing in cloud-native data infrastructure, machine learning pipelines, blockchain solutions, and quantum machine learning research.",
  authors: [{ name: "Rohit Girish Belagali" }],
  keywords: [
    "Software Engineer",
    "Machine Learning",
    "Data Infrastructure",
    "Web3",
    "Quantum Computing",
    "Solidity",
    "Python",
    "Bengaluru",
  ],
  openGraph: {
    title: "Rohit Girish Belagali — Software & Machine Learning Engineer",
    description:
      "Software & Machine Learning engineering: Cloud-native data infrastructure, blockchain solutions, and quantum computing research.",
    type: "website",
    locale: "en_US",
    siteName: "rohit.exe",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rohit Girish Belagali — Software & Machine Learning Engineer",
    description:
      "Software & Machine Learning engineering: Cloud-native data infrastructure, blockchain solutions, and quantum computing research.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#070709",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}

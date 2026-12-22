import "./globals.css";
import { Instrument_Serif, JetBrains_Mono, Instrument_Sans } from "next/font/google";
import { ThemeProvider } from "../components/ThemeProvider";
import Footer from "./(components)/Footer";
import Navbar from "./(components)/Navbar";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  style: ["normal", "italic"],
  weight: "400",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
});

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Danna Sandez | Portfolio",
  description:
    "Full-stack software engineer. React, Next.js, NestJS and PostgreSQL. 1st place, NASA Space Apps 2025.",
  metadataBase: new URL("https://nanna.dev"),
  openGraph: {
    title: "Danna Sandez | Portfolio",
    description:
      "Full-stack software engineer. React, Next.js, NestJS and PostgreSQL. 1st place, NASA Space Apps 2025.",
    url: "https://nanna.dev",
    siteName: "Danna Sandez",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Danna Sandez | Portfolio",
    description:
      "Full-stack software engineer. React, Next.js, NestJS and PostgreSQL. 1st place, NASA Space Apps 2025.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${jetbrains.variable} ${instrument.variable}`}
    >
      <body className="antialiased transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} storageKey="herbarium-theme">
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

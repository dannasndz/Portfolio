import "./globals.css";
import { Playfair_Display, Instrument_Sans } from "next/font/google";
import { ThemeProvider } from "../components/ThemeProvider";
import Footer from "./(components)/Footer";
import Navbar from "./(components)/Navbar";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700", "800", "900"],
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
    "Software engineer focused on frontend, passionate about creating incredible digital experiences.",
  metadataBase: new URL("https://nanna.dev"),
  openGraph: {
    title: "Danna Sandez | Portfolio",
    description:
      "Software engineer focused on frontend, passionate about creating incredible digital experiences.",
    url: "https://nanna.dev",
    siteName: "Danna Sandez",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Danna Sandez | Portfolio",
    description:
      "Software engineer focused on frontend, passionate about creating incredible digital experiences.",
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
      suppressHydrationWarning
      className={`${playfair.variable} ${instrument.variable}`}
    >
      <body className="antialiased transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

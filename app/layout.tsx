import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LeoStim – kapalný huminový biostimulátor pro zemědělství",
  description:
    "LeoStim je vysoce účinný kapalný huminový biostimulátor s huminovými kyselinami, draslíkem a polysacharidy. Stimuluje kořeny, zlepšuje výnosy, chrání vaše plodiny.",
  keywords: [
    "biostimulátor",
    "huminové kyseliny",
    "LeoStim",
    "zemědělství",
    "hnojivo",
    "humic acid",
    "biostimulant",
  ],
  authors: [{ name: "Organic Leonardite Solutions" }],
  openGraph: {
    title: "LeoStim – kapalný huminový biostimulátor",
    description: "Stimuluje kořeny, zlepšuje výnosy, chrání vaše plodiny.",
    locale: "cs_CZ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="cs"
      className={`${montserrat.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}

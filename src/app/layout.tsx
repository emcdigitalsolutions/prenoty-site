import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Prenoty - Prenota in un tap",
    template: "%s | Prenoty",
  },
  description:
    "Prenoty semplifica le prenotazioni: trova il tuo negozio, scegli il servizio e prenota in pochi tap. Gratis per clienti e negozianti.",
  keywords: [
    "prenotazioni",
    "prenota online",
    "barbiere",
    "parrucchiere",
    "estetista",
    "appuntamenti",
    "gestione negozio",
  ],
  openGraph: {
    title: "Prenoty - Prenota in un tap",
    description:
      "Trova il tuo negozio, scegli il servizio e prenota in pochi tap.",
    type: "website",
    locale: "it_IT",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className={`${inter.variable} antialiased`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

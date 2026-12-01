import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif, Press_Start_2P } from "next/font/google";
import "./globals.css";
import "devicon/devicon.min.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});
const pressStart2P = Press_Start_2P({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-press-start-2p",
});

export const metadata: Metadata = {
  title: "boseriko.com — Bos Eriko's Portfolio",
  description: "My random creations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable} ${pressStart2P.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

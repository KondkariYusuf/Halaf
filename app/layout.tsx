import type { Metadata, Viewport } from "next";
import { Archivo, Bodoni_Moda, Figtree, Hanken_Grotesk, JetBrains_Mono, League_Gothic, Montserrat } from "next/font/google";
import "./globals.css";

const logo = Montserrat({ subsets: ["latin"], variable: "--f-logo" });
const gothic = League_Gothic({ subsets: ["latin"], axes: ["wdth"], variable: "--f-gothic" });
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--f-archivo" });
const didone = Bodoni_Moda({ subsets: ["latin"], style: "italic", variable: "--f-didone" });
const sans = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--f-sans" });
const round = Figtree({ subsets: ["latin", "latin-ext"], variable: "--f-round" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono" });

export const metadata: Metadata = { title: "HALAF | Denim Archive", description: "Raw textures, modern silhouettes and timeless denim by HALAF." };
export const viewport: Viewport = { themeColor: "#0c0c0b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={[logo, gothic, archivo, didone, sans, round, mono].map((f) => f.variable).join(" ")}>
      <body>{children}</body>
    </html>
  );
}

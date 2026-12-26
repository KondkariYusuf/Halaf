import type { Metadata, Viewport } from "next";
import { Inter_Tight, Pinyon_Script } from "next/font/google";
import { StoreProvider } from "@/components/store";
import { Footer } from "@/components/v4/footer";

const tight = Inter_Tight({ subsets: ["latin", "latin-ext"], variable: "--f-tight" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--f-script" });

export const metadata: Metadata = { title: "HALAF | Worn Loose", description: "Loose denim and the few things that go with it." };
export const viewport: Viewport = { themeColor: "#f4f3f0", colorScheme: "light" };

export default function LightLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`light flex min-h-dvh flex-col overflow-x-clip ${tight.variable} ${script.variable}`}>
      <StoreProvider v="v4">
        <main className="flex-1">{children}</main>
        <Footer />
      </StoreProvider>
    </div>
  );
}

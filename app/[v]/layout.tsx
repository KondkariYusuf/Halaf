import { StoreProvider } from "@/components/store";
import { versions, type V } from "@/lib/data";

export const dynamicParams = false;
export const generateStaticParams = () => versions.map((v) => ({ v }));

export default async function VersionLayout({ children, params }: { children: React.ReactNode; params: Promise<{ v: string }> }) {
  return <StoreProvider v={(await params).v as V}>{children}</StoreProvider>;
}

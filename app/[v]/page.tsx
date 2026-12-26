import { V1Home } from "@/components/v1-home";
import { V2Home } from "@/components/v2-home";
import { V3Home } from "@/components/v3-home";
import type { V } from "@/lib/data";

const homes = { v1: V1Home, v2: V2Home, v3: V3Home };

export default async function Home({ params }: { params: Promise<{ v: string }> }) {
  const Page = homes[(await params).v as V];
  return <Page />;
}

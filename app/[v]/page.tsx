import { V1Home } from "@/components/v1-home";
import { V3Home } from "@/components/v3-home";
import type { V } from "@/lib/data";

const homes = { v1: V1Home, v3: V3Home };

export default async function Home({ params }: { params: Promise<{ v: string }> }) {
  const Page = homes[(await params).v as "v1" | "v3"];
  return <Page />;
}

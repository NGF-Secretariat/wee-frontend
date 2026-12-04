import { DataDashboard } from "@/app/components/data/DataDashboard";
import { pageMetadata } from "@/app/lib/seo";

export const metadata = pageMetadata("/dashboard/data");

export default function Page() {
  return <DataDashboard pillar="data" />;
}

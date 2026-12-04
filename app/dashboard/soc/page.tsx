import { DataDashboard } from "@/app/components/data/DataDashboard";
import { pageMetadata } from "@/app/lib/seo";

export const metadata = pageMetadata("/dashboard/soc");

export default function Page() {
  return <DataDashboard pillar="soc" />;
}

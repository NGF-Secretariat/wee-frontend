import { DataDashboard } from "@/app/components/data/DataDashboard";
import { pageMetadata } from "@/app/lib/seo";

export const metadata = pageMetadata("/dashboard/edu");

export default function Page() {
  return <DataDashboard pillar="edu" />;
}

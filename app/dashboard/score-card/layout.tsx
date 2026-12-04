import { pageMetadata } from "@/app/lib/seo";

export const metadata = pageMetadata("/dashboard/score-card");

export default function ScoreCardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

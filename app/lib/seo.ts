import type { Metadata } from "next";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://wee.ngf.gov.ng").replace(/\/$/, "");
export const SITE_NAME = "NGF WEE Dashboard";
export const SITE_DESCRIPTION =
  "Women Economic Empowerment (WEE) dashboard by the Nigeria Governors' Forum: state-by-state data and score cards on economic participation, education, health, political empowerment and legal indicators across Nigeria.";

export const SEO_ROUTES: Record<string, { title: string; description: string }> = {
  "/dashboard": {
    title: "Women Economic Empowerment Dashboard",
    description: "Overview of Women Economic Empowerment (WEE) across Nigeria's 36 states and the FCT, by the Nigeria Governors' Forum.",
  },
  "/dashboard/overview": {
    title: "WEE Overview – All Pillars",
    description: "Compare Nigerian states across every Women Economic Empowerment pillar: economic, education, sociocultural, health, political and legal.",
  },
  "/dashboard/econ": {
    title: "Economic Participation – Women in Nigeria",
    description: "Women's economic participation indicators by Nigerian state: employment, income, business ownership and access to finance.",
  },
  "/dashboard/edu": {
    title: "Education & Training – Women in Nigeria",
    description: "Education and training indicators for women and girls by Nigerian state: enrolment, literacy and skills.",
  },
  "/dashboard/soc": {
    title: "Sociocultural Indicators – Women in Nigeria",
    description: "Sociocultural indicators affecting women's empowerment across Nigerian states.",
  },
  "/dashboard/health": {
    title: "Women's Health Indicators – Nigeria",
    description: "Women's health indicators by Nigerian state, including maternal health and access to care.",
  },
  "/dashboard/pol": {
    title: "Political Empowerment – Women in Nigeria",
    description: "Women's political representation and participation by Nigerian state.",
  },
  "/dashboard/legal": {
    title: "Legal Protections – Women in Nigeria",
    description: "Legal frameworks and protections for women across Nigerian states.",
  },
  "/dashboard/data": {
    title: "Gender Data Explorer – Nigeria",
    description: "Explore, chart, table and compare gender data across Nigerian states and years.",
  },
  "/dashboard/score-card": {
    title: "WEE State Score Cards",
    description: "Women Economic Empowerment score cards ranking Nigerian states on key gender indicators.",
  },
};

export function pageMetadata(path: keyof typeof SEO_ROUTES | string): Metadata {
  const r = SEO_ROUTES[path] ?? { title: SITE_NAME, description: SITE_DESCRIPTION };
  return {
    title: r.title,
    description: r.description,
    alternates: { canonical: path },
    openGraph: { title: r.title, description: r.description, url: path, type: "website", siteName: SITE_NAME },
    twitter: { card: "summary_large_image", title: r.title, description: r.description },
  };
}

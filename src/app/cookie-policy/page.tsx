import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import PolicyPage from "@/components/PolicyPage";
import { cookiePolicy } from "@/data/policies";

export const metadata: Metadata = pageMetadata({
  title: "Cookie Policy",
  description:
    "How voussoir.in uses essential and analytics cookies and similar technologies, which third parties may set them, and how you can manage them in your browser.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return <PolicyPage policy={cookiePolicy} />;
}

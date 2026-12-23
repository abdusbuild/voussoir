import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import PolicyPage from "@/components/PolicyPage";
import { privacyPolicy } from "@/data/policies";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Voussoir collects, uses, shares and protects the personal information you give us through voussoir.in, how long we keep it and what your rights are.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return <PolicyPage policy={privacyPolicy} showToc />;
}

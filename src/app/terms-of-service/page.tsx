import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import PolicyPage from "@/components/PolicyPage";
import { termsOfService } from "@/data/policies";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "The terms that govern your use of voussoir.in, the website of Voussoir, covering intellectual property, project enquiries, liability and governing law.",
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  return <PolicyPage policy={termsOfService} showToc />;
}

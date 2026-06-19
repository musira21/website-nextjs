import type { Metadata } from "next";
import ExpertiseSection from "@/components/expertise/ExpertiseSection";
import { pageMetadata } from "@/lib/site-config";

export const metadata: Metadata = {
  title: pageMetadata.expertise.title,
  description: pageMetadata.expertise.description,
};

export default function ExpertisePage() {
  return <ExpertiseSection />;
}

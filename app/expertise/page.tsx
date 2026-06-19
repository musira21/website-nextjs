import type { Metadata } from "next";
import ExpertiseGrid from "@/components/expertise/ExpertiseGrid";
import PageSection from "@/components/layout/PageSection";
import { pageMetadata } from "@/lib/site-config";

export const metadata: Metadata = {
  title: pageMetadata.expertise.title,
  description: pageMetadata.expertise.description,
};

export default function ExpertisePage() {
  return (
    <PageSection title="Expertise">
      <ExpertiseGrid />
    </PageSection>
  );
}

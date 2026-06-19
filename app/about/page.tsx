import type { Metadata } from "next";
import StatsCounter from "@/components/about/StatsCounter";
import PageSection from "@/components/layout/PageSection";
import { pageMetadata } from "@/lib/site-config";

export const metadata: Metadata = {
  title: pageMetadata.about.title,
  description: pageMetadata.about.description,
};

export default function AboutPage() {
  return (
    <PageSection title="About">
      <StatsCounter />
    </PageSection>
  );
}

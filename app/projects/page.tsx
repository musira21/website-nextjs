import type { Metadata } from "next";
import PageSection from "@/components/layout/PageSection";
import ProjectList from "@/components/projects/ProjectList";
import { pageMetadata } from "@/lib/site-config";

export const metadata: Metadata = {
  title: pageMetadata.projects.title,
  description: pageMetadata.projects.description,
};

export default function ProjectsPage() {
  return (
    <PageSection title="Projects">
      <ProjectList />
    </PageSection>
  );
}

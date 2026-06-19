import type { Metadata } from "next";
import ProjectsSection from "@/components/projects/ProjectsSection";
import { pageMetadata } from "@/lib/site-config";

export const metadata: Metadata = {
  title: pageMetadata.projects.title,
  description: pageMetadata.projects.description,
};

export default function ProjectsPage() {
  return <ProjectsSection />;
}

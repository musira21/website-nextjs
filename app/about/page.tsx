import type { Metadata } from "next";
import AboutSection from "@/components/about/AboutSection";
import { pageMetadata } from "@/lib/site-config";

export const metadata: Metadata = {
  title: pageMetadata.about.title,
  description: pageMetadata.about.description,
};

export default function AboutPage() {
  return <AboutSection />;
}

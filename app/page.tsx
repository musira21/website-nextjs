import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import { pageMetadata } from "@/lib/site-config";

export const metadata: Metadata = {
  title: { absolute: pageMetadata.home.title },
  description: pageMetadata.home.description,
};

export default function HomePage() {
  return <HeroSection />;
}

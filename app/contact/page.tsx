import type { Metadata } from "next";
import ContactSection from "@/components/contact/ContactSection";
import { pageMetadata } from "@/lib/site-config";

export const metadata: Metadata = {
  title: pageMetadata.contact.title,
  description: pageMetadata.contact.description,
};

export default function ContactPage() {
  return <ContactSection />;
}

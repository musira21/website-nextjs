import type { Metadata } from "next";
import ContactInfo from "@/components/contact/ContactInfo";
import PageSection from "@/components/layout/PageSection";
import { pageMetadata } from "@/lib/site-config";

export const metadata: Metadata = {
  title: pageMetadata.contact.title,
  description: pageMetadata.contact.description,
};

export default function ContactPage() {
  return (
    <PageSection title="Contact">
      <ContactInfo />
    </PageSection>
  );
}

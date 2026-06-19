"use client";

import ContactClosing from "@/components/contact/ContactClosing";
import ContactEngagement from "@/components/contact/ContactEngagement";
import ContactIntro from "@/components/contact/ContactIntro";
import "./contact.css";

export default function ContactSection() {
  return (
    <>
      <ContactIntro />
      <ContactEngagement />
      <ContactClosing />
    </>
  );
}

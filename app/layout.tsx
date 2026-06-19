import type { Metadata } from "next";
import Script from "next/script";
import { Geist } from "next/font/google";
import LanguageProvider from "@/components/providers/LanguageProvider";
import DocumentTitleSync from "@/components/layout/DocumentTitleSync";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteNavbar from "@/components/layout/SiteNavbar";
import { en } from "@/lib/i18n/dictionaries/en";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: en.metadata.homeTitle,
    template: en.metadata.titleTemplate,
  },
  description: en.metadata.homeDescription,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-100`} suppressHydrationWarning>
      <body className="min-vh-100 d-flex flex-column">
        <Script id="bootstrap-theme" strategy="beforeInteractive">
          {`(function(){var t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-bs-theme",t);})();`}
        </Script>
        <Script id="locale-init" strategy="beforeInteractive">
          {`(function(){try{var l=localStorage.getItem("locale");if(l==="ko"||l==="en"){document.documentElement.lang=l;}}catch(e){}})();`}
        </Script>
        <LanguageProvider>
          <DocumentTitleSync />
          <SiteNavbar />
          <main className="flex-grow-1">{children}</main>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}

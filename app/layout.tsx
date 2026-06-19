import type { Metadata } from "next";
import Script from "next/script";
import { Geist } from "next/font/google";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteNavbar from "@/components/layout/SiteNavbar";
import { pageMetadata } from "@/lib/site-config";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: pageMetadata.home.title,
    template: "%s | Kim Jang Hwan",
  },
  description: pageMetadata.home.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} h-100`}
      suppressHydrationWarning
    >
      <body className="min-vh-100 d-flex flex-column">
        <Script id="bootstrap-theme" strategy="beforeInteractive">
          {`(function(){var t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-bs-theme",t);})();`}
        </Script>
        <SiteNavbar />
        <main className="flex-grow-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

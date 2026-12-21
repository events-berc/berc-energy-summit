import type { Metadata } from "next";
import { site, summitSiteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: site.name,
  icons: { icon: site.logo },
  ...(summitSiteUrl ? { metadataBase: new URL(summitSiteUrl) } : {}),
  robots: { index: Boolean(summitSiteUrl), follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import "@/styles/globals.css";
import type { Metadata, Viewport } from "next";
import { AppFooter } from "@/components/app-footer/app-footer";
import { AppHeader } from "@/components/app-header/app-header";
import AppBody from "@/components/app-body/app-body";
import { organization } from "@/lib/constants";
import { fontBody, fontDisplay } from "@/lib/fonts";
import React from "react";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.oaeg.lk"),
  title: `Official Website of ${organization.shortName}`,
  description: organization.name,
  twitter: {
    title: `Official Website of ${organization.shortName}`,
  },
  openGraph: {
    title: `Official Website of ${organization.shortName}`,
    url: "https://www.oaeg.lk",
  },
  manifest: "/site.webmanifest",
};

const viewport: Viewport = {
  themeColor: "#6E111B",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fontDisplay.variable} ${fontBody.variable}`}>
      <body className="bg-white font-sans text-ink antialiased">
        <AppHeader />
        <AppBody>{children}</AppBody>
        <AppFooter />
      </body>
    </html>
  );
}

export { viewport };

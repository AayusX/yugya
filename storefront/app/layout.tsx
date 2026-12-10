import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./storefront.css";
import { CatalogProvider } from "@/components/catalog-context";
import { PackageProvider } from "@/components/package-context";
import StorefrontHeader from "@/components/storefront-header";
import PackageBar from "@/components/package-bar";
import PackageDrawer from "@/components/package-drawer";
import SiteFooter from "@/components/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://store.yugya.com"),
  title: {
    default: "YUGYA Services — Digital solutions marketplace",
    template: "%s | YUGYA Services",
  },
  description:
    "Explore website development, web applications, hosting, cloud infrastructure, design and ongoing care. Combine services into one custom package.",
  applicationName: "YUGYA Services",
  openGraph: {
    title: "YUGYA Services — Digital solutions marketplace",
    description:
      "Explore and combine digital services from YUGYA, with scope and quotation confirmed through consultation.",
    siteName: "YUGYA Services",
    type: "website",
    url: "https://store.yugya.com",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#173D32",
};

export default function StoreLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <PackageProvider>
          <CatalogProvider>
            <StorefrontHeader />
            {children}
            <SiteFooter />
            <PackageBar />
            <PackageDrawer />
          </CatalogProvider>
        </PackageProvider>
      </body>
    </html>
  );
}

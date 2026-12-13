import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/dm-sans";
import { ShoppingProvider } from "@/features/shopping/shopping";
import "./globals.css";
import "@/features/shopping/shopping.css";

const siteUrl = "https://spraylite-nu.vercel.app";
const title = "Spraylite | Cooking Spray Collection";
const description = "Explore Olive Oil, Butter Flavour, Natural and Rice Bran Oil in a responsive, interactive cooking spray storefront. Independent frontend assessment.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  icons: { icon: "/images/branding/logo.png" },
  // The assessment is publicly accessible, but is not intended for search indexing.
  robots: { index: false, follow: false },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Spraylite — Independent Assessment",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: "/opengraph-image", alt: "Spraylite cooking spray collection — independent frontend assessment" }],
  },
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body><ShoppingProvider>{children}</ShoppingProvider></body></html>;
}

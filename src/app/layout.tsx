import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/dm-sans";
import { ShoppingProvider } from "@/features/shopping/shopping";
import "./globals.css";
import "@/features/shopping/shopping.css";

export const metadata: Metadata = {
  title: "Spraylite | Every great meal starts with a spray",
  description: "Discover the Spraylite cooking spray collection. Independent storefront assessment.",
  icons: { icon: "/images/branding/logo.png" }
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body><ShoppingProvider>{children}</ShoppingProvider></body></html>;
}

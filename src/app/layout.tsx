import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Spraylite | Every great meal starts with a spray", description: "Discover the Spraylite cooking spray collection. Independent storefront assessment." };
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}

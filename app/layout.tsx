import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ryukuma Studios — Shop & Portfolio",
  icons: { icon: "/RyukumaFavicon.png", shortcut: "/RyukumaFavicon.png", apple: "/RyukumaFavicon.png" },
  description: "Explore Roblox assets and the development portfolio of Ryukuma Studios.",
};

export const viewport: Viewport = { themeColor: "#0a0e17", colorScheme: "dark" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

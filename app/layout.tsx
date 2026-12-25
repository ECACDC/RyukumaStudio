import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ryukuma Studios — Shop & Portfolio",
  icons: { icon: "/RyukumaFavicon.png", shortcut: "/RyukumaFavicon.png", apple: "/RyukumaFavicon.png" },
  description: "Explore Roblox assets and the development portfolio of Ryukuma Studios.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

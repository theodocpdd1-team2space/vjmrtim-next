import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VJMRTIM | Premium VJ Assets",
  description: "Premium VJ assets, Resolume plugins, and visual library.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
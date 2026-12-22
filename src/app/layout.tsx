
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SMAILL | Product Identity & Ownership",
  description:
    "Verify products, track ownership and build trust throughout the product journey with SMAILL.",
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

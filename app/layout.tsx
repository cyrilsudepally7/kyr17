import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KYR Scaling — AI Growth Engine for Cosmetic Dental Practices",
  description:
    "The only all-in-one platform built for cosmetic dental practices. We handle your calls, follow-ups, and marketing, while you get back to transforming smiles.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon-logo-white.png" type="image/png" />
        <link rel="alternate icon" href="/favicon-logo-white.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

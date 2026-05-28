import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pexton Global Limited | Construction & Building Services",
  description:
    "Pexton Global Limited provides construction of commercial and domestic buildings, plus building completion and finishing services across the UK.",
  openGraph: {
    title: "Pexton Global Limited",
    description:
      "Construction of commercial and domestic buildings, plus building completion and finishing services across the UK.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pexton Global Limited",
    description:
      "Construction of commercial and domestic buildings, plus building completion and finishing services across the UK.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans bg-white text-black">{children}</body>
    </html>
  );
}

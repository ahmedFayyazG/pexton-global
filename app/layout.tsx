import type { Metadata } from "next";
import "./globals.css";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Watan Builders | Commercial Construction & Infrastructure",
  description:
    "Large-scale commercial construction company delivering offices, industrial facilities, retail developments, and infrastructure projects across the UK.",
  openGraph: {
    title: "Watan Builders",
    description:
      "Commercial construction, industrial facilities, and infrastructure delivery across the UK.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Watan Builders",
    description:
      "Commercial construction, industrial facilities, and infrastructure delivery across the UK.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-sans bg-white text-black">{children}</body>
    </html>
  );
}

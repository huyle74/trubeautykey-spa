import type { Metadata } from "next";
import "@/styles/common.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "TruBeauty Key Spa",
  description: "Premium spa and beauty services",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon. ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

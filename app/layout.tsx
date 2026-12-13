import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ARVIK Business Operations Hub",
  description: "Interactive fictional business operations demonstration",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

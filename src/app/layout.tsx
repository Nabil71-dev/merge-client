import type { Metadata } from "next";
import "./globals.css";

export const metadata:Metadata = {
  title: "Merge",
  description: "A developer-centric social networking platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

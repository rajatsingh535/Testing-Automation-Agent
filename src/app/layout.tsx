import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Testing Automation Agent",
  description: "Automate your testing with AI-powered browser automation and GitHub integration",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}

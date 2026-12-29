import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Asmi Bae CodeSphere — Asmita Rahman | 3D AI & Software Portfolio",
  description:
    "Asmita Rahman (CSE Student, DIU) — AI & Machine Learning, Software Development, Coding Education, and Tech Innovation.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <body>{children}</body>
    </html>
  );
}

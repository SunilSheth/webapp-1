import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import EshaFloatingWidget from "@/components/EshaFloatingWidget";

export const metadata: Metadata = {
  title: "Adornia — Custom Jewellery Design with Esha AI",
  description:
    "Search, design, and shortlist custom jewellery with the help of Esha, your AI jewellery design concierge.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-neutral-50 text-neutral-900">
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-neutral-200 bg-white py-8 text-center text-sm text-neutral-500">
          Adornia — Custom Jewellery Design Studio · Powered by Esha AI
        </footer>
        <EshaFloatingWidget />
      </body>
    </html>
  );
}

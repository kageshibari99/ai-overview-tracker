import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Overview Tracker — Lacak Brand Klienmu di Google AI Overview",
  description: "Hentikan ngomong teori GEO, mulai tunjukkan datanya.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}

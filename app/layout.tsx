import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EcoRecycle - Daur Ulang untuk Masa Depan Hijau",
  description: "Platform daur ulang barang bekas untuk lingkungan yang lebih bersih dan hijau. Setor barang tidak terpakai Anda dan jadilah bagian dari perubahan!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}

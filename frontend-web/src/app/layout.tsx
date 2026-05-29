import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Showroom - Temukan Kendaraan Impian Anda',
  description: 'Showroom kendaraan terpercaya dengan koleksi terbaik',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}

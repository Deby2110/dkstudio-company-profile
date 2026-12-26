import './globals.css';

export const metadata = {
  title: 'DK Studio — Website & Katalog UMKM',
  description:
    'DK Studio membantu UMKM tampil online dengan website, landing page katalog, dan dashboard penjualan yang rapi.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}

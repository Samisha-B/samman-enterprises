import './globals.css';
import { Manrope, Inter } from 'next/font/google';

const heading = Manrope({ subsets: ['latin'], variable: '--font-heading', weight: ['600', '700', '800'] });
const body = Inter({ subsets: ['latin'], variable: '--font-body' });

export const metadata = {
  title: 'Samman Enterprises | Contract Farming & Bulk Fresh Produce Supplier',
  description:
    'Reputed supplier of fresh fruits and vegetables, sourced directly from farms through long-term contract farming. Supplier to quick-commerce delivery platforms.',
  icons: { icon: '/images/logo.png', apple: '/images/logo.png' },
};

export const viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}

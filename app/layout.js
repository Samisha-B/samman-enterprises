import './globals.css';

export const metadata = {
  title: 'Samman Enterprises | Contract Farming & Fresh Produce Supplier',
  description:
    'Reputed bulk supplier of fresh fruits and vegetables, direct from farms, through long-term contract farming. Supplying quick-commerce platforms.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-800 antialiased">{children}</body>
    </html>
  );
}

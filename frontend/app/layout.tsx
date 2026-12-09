import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CredFlow | SME trade finance demo',
  description: 'A consent-led SME underwriting prototype using synthetic financial data.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-[#f6f9ff]">
        {children}
      </body>
    </html>
  );
}

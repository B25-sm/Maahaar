import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'Maahaar | Home-Cooked Food Marketplace',
  description: 'Hyperlocal home-cooked food marketplace. Inspected, hygienic, accountable. Fresh batches from trusted home cooks.',
  keywords: ['home cooked food', 'hyperlocal', 'food delivery', 'maahaar'],
  openGraph: {
    title: 'Maahaar | Home-Cooked Food Marketplace',
    description: 'Hyperlocal home-cooked food marketplace. Inspected, hygienic, accountable.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

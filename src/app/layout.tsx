import './globals.css';
import type { Metadata } from 'next';
import Navigation from '@/components/layout/Navigation';
import AuthProvider from '@/providers/AuthProvider';

export const metadata: Metadata = {
  title: 'DailyObjects',
  description:
    'DailyObjects — a premium designer phone cases and accessories e-commerce storefront with a clean, minimal aesthetic, bold photography, product catalog grid, product detail pages, cart, user accounts, and a checkout flow.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground">
        <AuthProvider>
          <Navigation />
          <main className="min-h-screen">{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}

import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Join as Delivery Partner | Earn Delivering with Dealplex',
  description:
    'Become a Dealplex delivery partner. Flexible hours, weekly payouts & performance incentives. Deliver groceries, food & medicines in your city. Register now.',
  keywords:
    'delivery partner jobs, delivery boy jobs near me, earn money delivering, dealplex delivery partner, delivery job india, bike delivery jobs, part time delivery jobs, zomato delivery alternative, swiggy delivery alternative, blinkit delivery partner, zepto delivery jobs, food delivery jobs, grocery delivery jobs, courier jobs near me, earn from delivery, freelance delivery jobs, delivery gig india, join delivery team, logistics jobs india, delivery executive jobs',

  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
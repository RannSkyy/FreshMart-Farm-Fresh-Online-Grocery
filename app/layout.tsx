import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'FreshMart — Farm-Fresh Online Grocery & Same-Day Delivery',
  description:
    'Shop from thousands of farm-fresh fruits, vegetables, dairy, bakery, meat, and daily essentials at unbeatable prices with same-day delivery.',
  openGraph: {
    title: 'FreshMart — Farm-Fresh Online Grocery & Same-Day Delivery',
    description:
      'Shop from thousands of farm-fresh fruits, vegetables, dairy, bakery, meat, and daily essentials at unbeatable prices.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FreshMart — Farm-Fresh Online Grocery',
    description:
      'Shop from thousands of farm-fresh fruits, vegetables, dairy, and daily essentials with same-day delivery.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${playfairDisplay.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/remixicon@4.5.0/fonts/remixicon.css"
        />
      </head>
      <body
        className="bg-[#F6F7F8] text-[#111827] font-sans antialiased selection:bg-[#0D5B36] selection:text-white overflow-x-hidden"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}

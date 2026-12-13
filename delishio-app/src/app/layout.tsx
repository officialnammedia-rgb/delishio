import React, { Suspense } from 'react';
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { DelishioProvider } from '@/context/DelishioContext';
import { ReceiptDrawer } from '@/components/ReceiptDrawer';
import { PartnerB2BModal } from '@/components/PartnerB2BModal';
import { PwaRegister } from '@/components/PwaRegister';
import { RouteTransitionLoader } from '@/components/RouteTransitionLoader';

export const metadata: Metadata = {
  metadataBase: new URL('https://delishio.namankumar.dev'),
  title: {
    default: 'delishio — Fair Food Delivery',
    template: '%s | delishio',
  },
  description:
    '₹0 Platform Fee. Exact Dine-In Menu Prices. Flat 10–12% partner rates for Delhi kitchens.',
  manifest: '/manifest.webmanifest',
  openGraph: {
    title: 'delishio — Pay Real Menu Price',
    description:
      'Same as dine-in rates. ₹0 platform fee for diners and ~90% payout kept by kitchens.',
    type: 'website',
    siteName: 'delishio',
    images: [{ url: '/images/hero-poster.jpg', width: 1200, height: 630, alt: 'delishio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'delishio — Fair Food Delivery',
    description: '₹0 Platform Fee • Exact Menu Prices • ~90% kept by kitchens.',
    images: ['/images/hero-poster.jpg'],
  },
  appleWebApp: {
    capable: true,
    title: 'delishio',
    statusBarStyle: 'black-translucent',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: '#230C33',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-[100dvh] bg-[#230C33] text-[#FAF8F5] font-sans antialiased selection:bg-[#FF4D3D] selection:text-white">
        <DelishioProvider>
          <PwaRegister />
          <Suspense fallback={null}>
            <RouteTransitionLoader />
          </Suspense>
          {children}
          <ReceiptDrawer />
          <PartnerB2BModal />
        </DelishioProvider>
      </body>
    </html>
  );
}

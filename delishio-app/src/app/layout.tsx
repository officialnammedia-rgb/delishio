import type { Metadata, Viewport } from 'next';
import './globals.css';
import { DelishioProvider } from '@/context/DelishioContext';
import { ReceiptDrawer } from '@/components/ReceiptDrawer';
import { PartnerB2BModal } from '@/components/PartnerB2BModal';
import { PwaRegister } from '@/components/PwaRegister';
import { RouteTransitionLoader } from '@/components/RouteTransitionLoader';

export const metadata: Metadata = {
  title: 'delishio — Fair Food Delivery',
  description:
    '₹0 Platform Fee. Exact Menu Prices. 10–12% fair partner rates for Delhi kitchens.',
  manifest: '/manifest.webmanifest',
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
          <RouteTransitionLoader />
          {children}
          <ReceiptDrawer />
          <PartnerB2BModal />
        </DelishioProvider>
      </body>
    </html>
  );
}

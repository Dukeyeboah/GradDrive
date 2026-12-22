import type React from 'react';
import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { AuthProvider } from '@/contexts/AuthContext';
import { DataProvider } from '@/contexts/DataContext';
import { ViewModeProvider } from '@/contexts/ViewModeContext';
import './globals.css';

const _geist = Geist({ variable: '--geist', subsets: ['latin'] });


const title = 'Grad Drive — Your next chapter starts here';
const description = 'Practical tools, creative ideas and travel experiences for life after graduation.';
const shareImage = 'https://www.graddrive.com/grad-drive-share.jpg?v=drive';
const alt = 'Grad Drive — A graduation cap at open doors leading to a sunrise.';

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL('https://www.graddrive.com'),
  icons: {
    apple: [{ url: '/apple-icon.png?v=drive-gold', sizes: '180x180', type: 'image/png' }],
    icon: [
      { url: '/icon.png?v=drive-gold', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png?v=drive-gold', sizes: '192x192' },
      { url: '/icon-512.png?v=drive-gold', sizes: '512x512' },
    ],
    shortcut: '/favicon.ico?v=drive-gold',
  },
  openGraph: {
    title,
    description,
    siteName: 'Grad Drive',
    type: 'website',
    images: [{ url: shareImage, width: 1200, height: 630, alt }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [{ url: shareImage, alt }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body className={`${_geist.variable} font-sans antialiased`}>
        <AuthProvider>
          <ViewModeProvider>
            <DataProvider>{children}</DataProvider>
          </ViewModeProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  );
}

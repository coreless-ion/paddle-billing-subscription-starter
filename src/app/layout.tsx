/* eslint-disable @next/next/no-sync-scripts -- Cookiebot requires a synchronous script tag in the document head for automatic blocking. */
import '../styles/globals.css';
import '../styles/layout.css';
import { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import Script from 'next/script';

export const metadata: Metadata = {
  metadataBase: new URL('https://paynis.com'),
  title: 'Paynis - Secure Private Exchange Platform',
  description:
    'Paynis is a secure private exchange platform for crypto-to-FIAT, FIAT-to-crypto, and crypto-to-crypto exchanges, serving customers in 65+ countries.',
  icons: {
    icon: '/blacklogo.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={'min-h-full dark'}>
      <head>
        <script
          id="Cookiebot"
          src="https://consent.cookiebot.com/uc.js"
          data-cbid="850d7d52-0bf9-4ee9-ada2-dee8295ccc11"
          data-blockingmode="auto"
          type="text/javascript"
        />
      </head>
      <body className="font-sans">
        {children}
        <Toaster />
      </body>
    </html>
  );
}

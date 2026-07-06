import '../styles/globals.css';
import '../styles/layout.css';
import { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';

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
      <body className="font-sans">
        {children}
        <Toaster />
      </body>
    </html>
  );
}

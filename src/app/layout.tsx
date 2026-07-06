import '../styles/globals.css';
import '../styles/layout.css';
import { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  metadataBase: new URL('https://paynis.com'),
  title: 'Paynis Private Exchange',
  description:
    'Paynis Private Exchange is a private platform for crypto exchanges to FIAT and FIAT to crypto, serving customers in 65+ countries.',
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

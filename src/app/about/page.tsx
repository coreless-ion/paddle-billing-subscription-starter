import type { Metadata } from 'next';
import { AboutPage } from '@/components/about/about-page';

export const metadata: Metadata = {
  title: 'About | Paynis Private Exchange',
  description:
    'Learn about Paynis, a secure private exchange platform for crypto-to-FIAT, FIAT-to-crypto, and crypto-to-crypto exchange services.',
};

export default function About() {
  return <AboutPage />;
}

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const footerLinks = [
  { href: '/about', label: 'About' },
  { href: '/terms', label: 'Terms and Conditions' },
  { href: '/privacy', label: 'Privacy Policy' },
];

export function PoweredByPaddle() {
  return (
    <>
      <Separator className={'footer-border'} />
      <footer className={'mx-auto max-w-7xl px-8 py-8'}>
        <div
          className={
            'rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-7 text-muted-foreground shadow-[0_24px_80px_rgba(0,0,0,0.16)] backdrop-blur md:px-8'
          }
        >
          <div className={'flex flex-col gap-6 md:flex-row md:items-center md:justify-between'}>
            <div className={'max-w-2xl'}>
              <p className={'text-base font-medium text-primary'}>Paynis - Secure Private Exchange Platform.</p>
              <p className={'mt-2 text-sm leading-6'}>
                Private crypto-to-FIAT, FIAT-to-crypto, and crypto-to-crypto exchange services. Registered in the United
                States as Paynis PE LLC and regulated by Fintrack.
              </p>
            </div>
            <nav className={'flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-end'} aria-label="Footer links">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  className={
                    'group inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm leading-[14px] text-primary transition hover:border-white/20 hover:bg-white/[0.08]'
                  }
                  href={link.href}
                >
                  {link.label}
                  <ArrowUpRight
                    className={'h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5'}
                  />
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}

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
        <div className={'flex flex-col gap-6 text-muted-foreground md:flex-row md:items-center md:justify-between'}>
          <div className={'max-w-2xl'}>
            <p className={'text-base font-medium text-primary'}>Paynis Private Exchange</p>
            <p className={'mt-2 text-sm leading-6'}>Secure Private Exchange Platform.</p>
          </div>
          <nav className={'flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-end'} aria-label="Footer links">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                className={
                  'group inline-flex items-center gap-2 text-sm leading-[14px] text-primary transition hover:text-muted-foreground'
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
      </footer>
    </>
  );
}

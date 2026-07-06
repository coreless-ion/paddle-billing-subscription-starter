import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const footerLinks = [
  { href: '/about', label: 'About' },
  { href: '/terms', label: 'Terms' },
  { href: '/privacy', label: 'Privacy' },
];

export function PoweredByPaddle() {
  return (
    <>
      <Separator className={'footer-border'} />
      <footer className={'mx-auto w-full max-w-7xl px-4 py-2 sm:px-6 md:px-8 md:py-8'}>
        <div className={'flex items-center justify-between gap-3 text-muted-foreground md:gap-6'}>
          <div className={'flex min-w-0 items-center gap-2 md:max-w-2xl md:gap-3'}>
            <Image
              className={'h-7 w-7 shrink-0 md:hidden'}
              src={'/whitelogo.svg'}
              alt={'Paynis Private Exchange'}
              width={40}
              height={40}
            />
            <div className={'min-w-0'}>
              <p className={'text-sm font-medium leading-none text-primary md:text-base md:leading-normal'}>Paynis</p>
              <p className={'mt-2 hidden text-sm leading-6 md:block'}>Secure Private Exchange Platform.</p>
            </div>
          </div>
          <nav
            className={'flex shrink-0 items-center gap-2 sm:gap-3 md:flex-wrap md:justify-end'}
            aria-label="Footer links"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                className={
                  'group inline-flex items-center gap-1 text-xs leading-none text-primary transition hover:text-muted-foreground sm:gap-1.5 md:gap-2 md:text-sm md:leading-[14px]'
                }
                href={link.href}
              >
                {link.label}
                <ArrowUpRight
                  className={
                    'h-3 w-3 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:h-4 md:w-4'
                  }
                />
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}

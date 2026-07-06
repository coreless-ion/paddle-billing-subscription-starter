import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Footer } from '@/components/home/footer/footer';
import { HomePageBackground } from '@/components/gradients/home-page-background';

interface LegalPageShellProps {
  title: string;
  updatedAt: string;
  children: React.ReactNode;
}

export function LegalPageShell({ title, updatedAt, children }: LegalPageShellProps) {
  return (
    <>
      <HomePageBackground />
      <header className={'mx-auto flex max-w-7xl items-center justify-between px-[32px] py-[18px]'}>
        <Link className={'flex items-center'} href={'/'} aria-label="Paynis home">
          <Image className="block h-10 w-10" src="/whitelogo.svg" width={40} height={40} alt="Paynis" />
        </Link>
        <Link
          className={
            'inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-primary transition hover:bg-white/[0.08]'
          }
          href={'/'}
        >
          <ArrowLeft className={'h-4 w-4'} />
          Back home
        </Link>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-10 text-primary sm:px-8 sm:py-16">
        <article className="rounded-[28px] border border-white/10 bg-[#091111]/90 p-6 shadow-[0_24px_120px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:p-10 md:p-12">
          <div
            className={
              'mb-8 inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-muted-foreground shadow-[0_0_40px_rgba(117,173,255,0.08)] backdrop-blur'
            }
          >
            Paynis legal
          </div>
          <h1 className="text-4xl font-medium tracking-[-0.8px] md:text-5xl">{title}</h1>
          <p className="mt-4 text-muted-foreground">Last updated: {updatedAt}</p>
          <div className="mt-10 space-y-8 text-base leading-7 text-primary/80">{children}</div>
        </article>
      </main>
      <Footer />
    </>
  );
}

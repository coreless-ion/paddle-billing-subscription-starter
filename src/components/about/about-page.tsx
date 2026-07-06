'use client';

import Image from 'next/image';
import { useState } from 'react';
import '../../styles/home-page.css';
import { Footer } from '@/components/home/footer/footer';
import Header from '@/components/home/header/header';
import { LocalizationBanner } from '@/components/home/header/localization-banner';
import { HomePageBackground } from '@/components/gradients/home-page-background';

const exchangeServices = [
  {
    title: 'Crypto to FIAT',
    description:
      'Convert supported digital assets into traditional currency through a guided private flow, with attention to payout details, compliance checks, and settlement clarity.',
  },
  {
    title: 'FIAT to crypto',
    description:
      'Move from bank-supported FIAT rails into digital assets with clear instructions, wallet confirmation, and exchange status visibility before completion.',
  },
  {
    title: 'Crypto to crypto',
    description:
      'Exchange one digital asset for another while reviewing wallet addresses, network compatibility, liquidity availability, and transaction confirmations.',
  },
];

export function AboutPage() {
  const [country, setCountry] = useState('US');

  return (
    <>
      <LocalizationBanner country={country} onCountryChange={setCountry} />
      <div>
        <HomePageBackground />
        <Header user={null} />
        <main className={'mx-auto max-w-7xl px-[32px] pb-4 pt-16 text-primary'}>
          <section className={'mx-auto max-w-4xl text-center'}>
            <div
              className={
                'mx-auto mb-5 inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-muted-foreground shadow-[0_0_40px_rgba(117,173,255,0.08)] backdrop-blur'
              }
            >
              About Paynis Private Exchange
            </div>
            <h1 className={'text-[44px] leading-[48px] md:text-[72px] md:leading-[76px] tracking-[-1.6px] font-medium'}>
              A secure private exchange platform for modern digital asset movement.
            </h1>
            <p
              className={
                'mx-auto mt-6 max-w-3xl text-[18px] leading-[28px] text-muted-foreground md:text-[20px] md:leading-[30px]'
              }
            >
              Paynis is designed for people who need a calmer, clearer way to request private exchange services across
              crypto-to-FIAT, FIAT-to-crypto, crypto-to-crypto, and other supported conversion paths.
            </p>
          </section>

          <section className={'mt-14 grid gap-5 md:grid-cols-[0.9fr_1.1fr] md:items-center'}>
            <div
              className={
                'overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] shadow-[0_24px_80px_rgba(0,0,0,0.18)]'
              }
            >
              <Image
                src={
                  'https://cdn.dribbble.com/userupload/18821751/file/original-b20c702f044e71229b37c3dbf208d73a.png?resize=752x&vertical=center'
                }
                alt={'Private exchange dashboard illustration'}
                width={752}
                height={564}
                className={'h-full min-h-[280px] w-full object-cover'}
              />
            </div>
            <div
              className={
                'overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] shadow-[0_24px_80px_rgba(0,0,0,0.18)]'
              }
            >
              <Image
                src={
                  'https://cdn.dribbble.com/userupload/44170396/file/original-636a4266830e84947065a00db5347480.png?resize=2400x1800&vertical=center'
                }
                alt={'Secure crypto exchange interface illustration'}
                width={1200}
                height={900}
                className={'h-full min-h-[280px] w-full object-cover'}
              />
            </div>
          </section>

          <section className={'mt-14 grid gap-5 md:grid-cols-3'}>
            {exchangeServices.map((service) => (
              <article
                key={service.title}
                className={
                  'rounded-3xl border border-white/10 bg-white/[0.035] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.14)] backdrop-blur'
                }
              >
                <h2 className={'text-2xl font-medium tracking-[-0.4px]'}>{service.title}</h2>
                <p className={'mt-4 text-base leading-7 text-muted-foreground'}>{service.description}</p>
              </article>
            ))}
          </section>

          <section
            className={
              'mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.14)] backdrop-blur md:p-8'
            }
          >
            <div className={'grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-start'}>
              <div>
                <p className={'text-sm font-medium uppercase tracking-[0.24em] text-muted-foreground'}>How it works</p>
                <h2 className={'mt-3 text-3xl font-medium tracking-[-0.6px] md:text-4xl'}>
                  Private exchange should feel structured, transparent, and secure.
                </h2>
              </div>
              <div className={'space-y-5 text-base leading-7 text-muted-foreground'}>
                <p>
                  Exchange platforms connect customers, liquidity, blockchain networks, payment partners, and compliance
                  review into one experience. A well-built platform helps users understand what they are converting,
                  where funds will settle, and what details must be verified before a transaction proceeds.
                </p>
                <p>
                  For crypto-to-FIAT exchanges, the focus is usually secure asset receipt, rate confirmation, compliant
                  payout handling, and reliable delivery to a bank or supported payment method. For FIAT-to-crypto, the
                  platform must confirm payment instructions, destination wallets, supported networks, and transaction
                  status before releasing assets.
                </p>
                <p>
                  Crypto-to-crypto exchanges add another layer: wallet address accuracy, chain compatibility, network
                  fees, liquidity, and confirmation timing. Paynis keeps these flows simple by emphasizing secure
                  requests, practical tracking, and a private-first presentation.
                </p>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}

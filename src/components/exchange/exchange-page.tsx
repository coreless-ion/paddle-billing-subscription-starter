'use client';

import { FormEvent } from 'react';
import Link from 'next/link';
import '../../styles/home-page.css';
import Header from '@/components/home/header/header';
import { PoweredByPaddle } from '@/components/home/footer/powered-by-paddle';
import { HomePageBackground } from '@/components/gradients/home-page-background';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const BTC_USD_RATE = '63,159.00';
const USD_GBP_RATE = '0.79';

export function ExchangePage() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <div className={'relative flex min-h-dvh flex-col overflow-y-auto md:h-dvh md:overflow-hidden'}>
      <HomePageBackground />
      <Header user={null} accountLabel={'User'} />
      <main
        className={
          'mx-auto flex min-h-0 w-full max-w-7xl flex-1 items-center justify-center px-[32px] py-4 md:overflow-y-auto'
        }
      >
        <form
          className={
            'w-full max-w-[520px] overflow-hidden rounded-[28px] border border-white/10 bg-white p-4 text-black shadow-[0_24px_80px_rgba(0,0,0,0.18)] sm:p-5'
          }
          onSubmit={handleSubmit}
        >
          <div className={'overflow-hidden rounded-[24px] border border-[#d6d6d6]'}>
            <div className={'flex items-center justify-between gap-4 p-5 sm:p-6'}>
              <div className={'min-w-0 flex-1'}>
                <label className={'text-base text-[#52565f]'} htmlFor={'gbp-balance'}>
                  Balance
                </label>
                <Input
                  id={'gbp-balance'}
                  name={'gbpBalance'}
                  readOnly={true}
                  value={'£24,580.00'}
                  className={
                    'mt-1 border-0 bg-transparent p-0 text-4xl font-semibold tracking-[-1px] text-black shadow-none focus-visible:ring-0 sm:text-5xl'
                  }
                />
              </div>
              <div className={'text-right'}>
                <p className={'text-3xl font-semibold tracking-[-0.5px]'}>GBP</p>
                <p className={'mt-1 text-sm text-[#52565f]'}>User balance</p>
              </div>
            </div>
            <div className={'border-t border-[#d6d6d6]'} />
            <div className={'flex items-center justify-between gap-4 p-5 sm:p-6'}>
              <div className={'min-w-0 flex-1'}>
                <label className={'text-base text-[#52565f]'} htmlFor={'withdraw-amount'}>
                  Withdraw
                </label>
                <Input
                  id={'withdraw-amount'}
                  min={'0'}
                  name={'withdrawAmount'}
                  placeholder={'0.00'}
                  required={true}
                  type={'number'}
                  className={
                    'mt-1 border-0 bg-transparent p-0 text-4xl font-semibold tracking-[-1px] text-black shadow-none placeholder:text-black/30 focus-visible:ring-0 sm:text-5xl'
                  }
                />
              </div>
              <div className={'text-right'}>
                <p className={'text-3xl font-semibold tracking-[-0.5px]'}>GBP</p>
                <p className={'mt-1 text-sm text-[#52565f]'}>Amount</p>
              </div>
            </div>
          </div>

          <div className={'mt-5 grid gap-3 sm:grid-cols-2'}>
            <Button
              type={'submit'}
              className={'h-14 rounded-full bg-black text-base font-semibold text-white hover:bg-black/90'}
            >
              Convert to FIAT
            </Button>
            <Button
              type={'submit'}
              className={'h-14 rounded-full bg-[#6374df] text-base font-semibold text-white hover:bg-[#5668d8]'}
            >
              Convert to crypto
            </Button>
          </div>

          <div
            className={'mt-5 flex flex-col gap-2 border-b border-[#e4e4e4] pb-4 text-sm text-[#52565f] sm:text-base'}
          >
            <div className={'flex items-center justify-between gap-4'}>
              <span>BTC/USD</span>
              <span className={'font-medium text-black'}>1 BTC = {BTC_USD_RATE} USD</span>
            </div>
            <div className={'flex items-center justify-between gap-4'}>
              <span>USD/GBP</span>
              <span className={'font-medium text-black'}>1 USD = {USD_GBP_RATE} GBP</span>
            </div>
          </div>

          <p className={'mt-4 text-sm leading-6 text-[#52565f]'}>
            Fees are included. See the{' '}
            <Link className={'font-medium text-black underline underline-offset-4'} href={'/terms'}>
              terms
            </Link>
            .
          </p>
        </form>
      </main>
      <PoweredByPaddle />
    </div>
  );
}

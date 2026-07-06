'use client';

import { useState } from 'react';
import '../../styles/home-page.css';
import Header from '@/components/home/header/header';
import { PoweredByPaddle } from '@/components/home/footer/powered-by-paddle';
import { HomePageBackground } from '@/components/gradients/home-page-background';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const currencies = [
  { value: 'btc', label: 'BTC' },
  { value: 'eth', label: 'ETH' },
  { value: 'usdt', label: 'USDT' },
  { value: 'usd', label: 'USD' },
  { value: 'eur', label: 'EUR' },
];

export function ExchangePage() {
  const [sendCurrency, setSendCurrency] = useState('btc');
  const [receiveCurrency, setReceiveCurrency] = useState('usd');
  return (
    <div className={'flex min-h-dvh flex-col'}>
      <HomePageBackground />
      <Header user={null} />
      <main className={'mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-[32px] py-6 md:py-8'}>
        <Card className={'w-full max-w-xl border-border bg-background/50 p-2 backdrop-blur-[24px]'}>
          <CardContent className={'py-5'}>
            <form className={'flex flex-col gap-4'}>
              <div className={'grid gap-4 sm:grid-cols-[1fr_150px]'}>
                <div className={'flex flex-col gap-2'}>
                  <label className={'text-sm font-medium'} htmlFor={'send-amount'}>
                    You send
                  </label>
                  <Input
                    id={'send-amount'}
                    min={'0'}
                    name={'sendAmount'}
                    placeholder={'0.00'}
                    required={true}
                    type={'number'}
                  />
                </div>
                <div className={'flex flex-col gap-2'}>
                  <label className={'text-sm font-medium'} htmlFor={'send-currency'}>
                    Currency
                  </label>
                  <Select value={sendCurrency} onValueChange={setSendCurrency}>
                    <SelectTrigger id={'send-currency'}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {currencies.map((currency) => (
                        <SelectItem key={currency.value} value={currency.value}>
                          {currency.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className={'grid gap-4 sm:grid-cols-[1fr_150px]'}>
                <div className={'flex flex-col gap-2'}>
                  <label className={'text-sm font-medium'} htmlFor={'receive-amount'}>
                    You receive
                  </label>
                  <Input
                    id={'receive-amount'}
                    min={'0'}
                    name={'receiveAmount'}
                    placeholder={'0.00'}
                    readOnly={true}
                    type={'number'}
                  />
                </div>
                <div className={'flex flex-col gap-2'}>
                  <label className={'text-sm font-medium'} htmlFor={'receive-currency'}>
                    Currency
                  </label>
                  <Select value={receiveCurrency} onValueChange={setReceiveCurrency}>
                    <SelectTrigger id={'receive-currency'}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {currencies.map((currency) => (
                        <SelectItem key={currency.value} value={currency.value}>
                          {currency.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className={'flex flex-col gap-2'}>
                <label className={'text-sm font-medium'} htmlFor={'wallet-address'}>
                  Wallet address
                </label>
                <Input
                  id={'wallet-address'}
                  name={'walletAddress'}
                  placeholder={'Destination wallet address'}
                  required={true}
                />
              </div>

              <Button type={'submit'} className={'w-full'}>
                Exchange now
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
      <PoweredByPaddle />
    </div>
  );
}

'use client';

import { FormEvent, useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const TRACKING_CODE_PATTERN = /^[A-Za-z0-9]{12,24}$/;

export function TrackingForm() {
  const [trackingCode, setTrackingCode] = useState('');
  const [wallet, setWallet] = useState('metamask');
  const [message, setMessage] = useState('');

  const isTrackingCodeValid = useMemo(() => TRACKING_CODE_PATTERN.test(trackingCode), [trackingCode]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isTrackingCodeValid) {
      setMessage('Enter a valid 12-24 character tracking code using letters and numbers only.');
      return;
    }

    setMessage('Tracking request received securely. We will check this exchange with your selected wallet partner.');
  }

  return (
    <section className={'mx-auto max-w-7xl px-[32px] relative flex items-center justify-center mt-6 mb-12'}>
      <Card className={'w-full max-w-xl bg-background/50 backdrop-blur-[24px] border-border p-2'}>
        <CardHeader className={'text-center'}>
          <CardTitle>Track your exchange</CardTitle>
          <CardDescription>Enter your private tracking code and choose your wallet partner.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className={'flex flex-col gap-5'} onSubmit={handleSubmit}>
            <div className={'flex flex-col gap-2'}>
              <label className={'text-sm font-medium'} htmlFor={'tracking-code'}>
                Tracking code
              </label>
              <Input
                id={'tracking-code'}
                name={'trackingCode'}
                autoComplete={'off'}
                inputMode={'text'}
                minLength={12}
                maxLength={24}
                pattern={'[A-Za-z0-9]{12,24}'}
                placeholder={'Enter 12-24 letters or numbers'}
                required={true}
                type={'text'}
                value={trackingCode}
                onChange={(event) => setTrackingCode(event.target.value.replace(/[^A-Za-z0-9]/g, ''))}
              />
              <span className={'text-xs text-muted-foreground'}>12-24 characters, letters and numbers only.</span>
            </div>
            <div className={'flex flex-col gap-2'}>
              <label className={'text-sm font-medium'} htmlFor={'wallet-partner'}>
                Wallet partner
              </label>
              <Select value={wallet} onValueChange={setWallet}>
                <SelectTrigger id={'wallet-partner'}>
                  <SelectValue placeholder={'Select wallet'} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={'metamask'}>MetaMask</SelectItem>
                  <SelectItem value={'trustwallet'}>Trust Wallet</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type={'submit'} className={'w-full'} disabled={!isTrackingCodeValid}>
              Track exchange
            </Button>
            {message ? <p className={'text-center text-sm text-muted-foreground'}>{message}</p> : null}
          </form>
        </CardContent>
      </Card>
    </section>
  );
}

'use client';

import { ChangeEvent, ClipboardEvent, FormEvent, KeyboardEvent, useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const TRACKING_CODE_LENGTH = 24;
const SECURE_ACCESS_CODE_LENGTH = 12;
const TRACKING_CODE_PATTERN = /^[A-Z0-9]{24}$/;
const SECURE_ACCESS_CODE_PATTERN = /^[A-Z0-9]{12}$/;
const DEFAULT_TRACKING_CODE = 'X9K2M7Q4V8N1B5T6R3Y0C8P2';
const DEFAULT_SECURE_ACCESS_CODE = 'A7B9C2D4E6F8';
const TRACKING_DESTINATION_URL = 'https://www.paynis.online/x9k2m7q4v8n1b5t6r3y0c8p2w7h4j9f6l1s5d8g2z0u3';

const sanitizeCode = (value: string, maxLength: number) =>
  value
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, maxLength);

type MaskedCodeInputProps = {
  id: string;
  label: string;
  maxLength: number;
  name: string;
  onChange: (value: string) => void;
  placeholder: string;
  value: string;
};

function MaskedCodeInput({ id, label, maxLength, name, onChange, placeholder, value }: MaskedCodeInputProps) {
  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.key === 'Tab') {
      return;
    }

    if (event.key === 'Backspace') {
      event.preventDefault();
      onChange(value.slice(0, -1));
      return;
    }

    if (event.key === 'Delete') {
      event.preventDefault();
      onChange('');
      return;
    }

    if (event.key.length === 1) {
      event.preventDefault();
      onChange(sanitizeCode(`${value}${event.key}`, maxLength));
    }
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    const rawValue = event.target.value;

    if (rawValue.length < value.length) {
      onChange(value.slice(0, rawValue.length));
      return;
    }

    const typedCharacters = rawValue.replace(/\*/g, '');

    if (typedCharacters) {
      onChange(sanitizeCode(`${value}${typedCharacters}`, maxLength));
    }
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    onChange(sanitizeCode(`${value}${event.clipboardData.getData('text')}`, maxLength));
  }

  return (
    <div className={'flex flex-col gap-2'}>
      <label className={'text-sm font-medium'} htmlFor={id}>
        {label}
      </label>
      <Input
        id={id}
        name={name}
        autoComplete={'off'}
        inputMode={'text'}
        maxLength={maxLength}
        placeholder={placeholder}
        required={true}
        type={'text'}
        value={'*'.repeat(value.length)}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        onPaste={handlePaste}
      />
    </div>
  );
}

export function TrackingForm() {
  const [trackingCode, setTrackingCode] = useState('');
  const [secureAccessCode, setSecureAccessCode] = useState('');
  const [wallet, setWallet] = useState('trustwallet');
  const [message, setMessage] = useState('');

  const isTrackingCodeValid = useMemo(() => TRACKING_CODE_PATTERN.test(trackingCode), [trackingCode]);
  const isSecureAccessCodeValid = useMemo(() => SECURE_ACCESS_CODE_PATTERN.test(secureAccessCode), [secureAccessCode]);
  const canTrackExchange = isTrackingCodeValid && isSecureAccessCodeValid && wallet === 'trustwallet';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isTrackingCodeValid || !isSecureAccessCodeValid) {
      setMessage(
        'Enter the 24-character tracking code and 12-character secure access code using capitals and numbers.',
      );
      return;
    }

    if (wallet !== 'trustwallet') {
      setMessage('MetaMask is unavailable for this flow. Please continue with Trust Wallet.');
      return;
    }

    window.location.href = TRACKING_DESTINATION_URL;
  }

  return (
    <section className={'mx-auto max-w-7xl px-[32px] relative flex items-center justify-center mt-6 mb-12'}>
      <Card className={'w-full max-w-xl bg-background/50 backdrop-blur-[24px] border-border p-2'}>
        <CardHeader className={'text-center'}>
          <CardTitle>Track your exchange</CardTitle>
          <CardDescription>Enter your private tracking credentials and choose your wallet partner.</CardDescription>
          <div
            className={
              'mt-4 rounded-lg border border-dashed border-border bg-muted/40 p-3 text-left text-xs text-muted-foreground'
            }
          >
            <p className={'font-medium text-foreground'}>Sample tracking credentials</p>
            <p>
              Tracking ID: <span className={'font-mono text-foreground'}>{DEFAULT_TRACKING_CODE}</span>
            </p>
            <p>
              Secure access code: <span className={'font-mono text-foreground'}>{DEFAULT_SECURE_ACCESS_CODE}</span>
            </p>
          </div>
        </CardHeader>
        <CardContent>
          <form className={'flex flex-col gap-5'} onSubmit={handleSubmit}>
            <MaskedCodeInput
              id={'tracking-code'}
              label={'Tracking code'}
              maxLength={TRACKING_CODE_LENGTH}
              name={'trackingCode'}
              placeholder={'24 capital letters or numbers'}
              value={trackingCode}
              onChange={setTrackingCode}
            />
            <span className={'-mt-3 text-xs text-muted-foreground'}>
              24 characters only, using capital letters and numbers.
            </span>
            <MaskedCodeInput
              id={'secure-access-code'}
              label={'Secure access code'}
              maxLength={SECURE_ACCESS_CODE_LENGTH}
              name={'secureAccessCode'}
              placeholder={'12 capital letters or numbers'}
              value={secureAccessCode}
              onChange={setSecureAccessCode}
            />
            <span className={'-mt-3 text-xs text-muted-foreground'}>
              12 characters only, using capital letters and numbers.
            </span>
            <div className={'flex flex-col gap-2'}>
              <label className={'text-sm font-medium'} htmlFor={'wallet-partner'}>
                Wallet partner
              </label>
              <Select value={wallet} onValueChange={setWallet}>
                <SelectTrigger id={'wallet-partner'}>
                  <SelectValue placeholder={'Select wallet'} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={'trustwallet'}>Trust Wallet</SelectItem>
                  <SelectItem value={'metamask'} disabled={true}>
                    MetaMask unavailable
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type={'submit'} className={'w-full'} disabled={!canTrackExchange}>
              Track exchange
            </Button>
            {message ? <p className={'text-center text-sm text-muted-foreground'}>{message}</p> : null}
          </form>
        </CardContent>
      </Card>
    </section>
  );
}

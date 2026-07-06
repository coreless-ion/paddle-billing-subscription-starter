'use client';

import { ChangeEvent, FormEvent, useMemo, useState } from 'react';
import Link from 'next/link';
import '../../styles/home-page.css';
import Header from '@/components/home/header/header';
import { PoweredByPaddle } from '@/components/home/footer/powered-by-paddle';
import { HomePageBackground } from '@/components/gradients/home-page-background';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const BTC_USD_RATE = '63,159.00';
const USD_GBP_RATE = '0.79';
const AVAILABLE_BALANCE = 24580;
const TRANSFER_FEE_RATE = 0.05;
const ACCOUNT_NAME = 'Adam Smith';

type WithdrawalType = 'fiat' | 'crypto' | null;
type WithdrawalStage = 'amount' | 'bank' | 'confirm' | 'status';

type BankDetails = {
  country: string;
  bankName: string;
  swiftCode: string;
  accountNumber: string;
  iban: string;
  bankAddress: string;
};

const initialBankDetails: BankDetails = {
  country: '',
  bankName: '',
  swiftCode: '',
  accountNumber: '',
  iban: '',
  bankAddress: '',
};

const formatGbp = (amount: number) =>
  new Intl.NumberFormat('en-GB', {
    currency: 'GBP',
    style: 'currency',
  }).format(amount);

export function ExchangePage() {
  const [stage, setStage] = useState<WithdrawalStage>('amount');
  const [withdrawalType, setWithdrawalType] = useState<WithdrawalType>(null);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [bankDetails, setBankDetails] = useState<BankDetails>(initialBankDetails);

  const numericAmount = Number(withdrawAmount) || 0;
  const fee = numericAmount * TRANSFER_FEE_RATE;
  const totalDebit = numericAmount + fee;
  const balanceAfterWithdrawal = Math.max(AVAILABLE_BALANCE - totalDebit, 0);

  const canContinue = useMemo(() => {
    if (stage === 'amount') {
      return numericAmount > 0 && numericAmount <= AVAILABLE_BALANCE;
    }

    if (stage === 'bank') {
      return Object.values(bankDetails).every((value) => value.trim().length > 0);
    }

    return true;
  }, [bankDetails, numericAmount, stage]);

  function handleBankDetailChange(field: keyof BankDetails) {
    return (event: ChangeEvent<HTMLInputElement>) => {
      setBankDetails((currentDetails) => ({
        ...currentDetails,
        [field]: event.target.value,
      }));
    };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (stage === 'amount' && canContinue) {
      setWithdrawalType('fiat');
      setStage('bank');
      return;
    }

    if (stage === 'bank' && canContinue) {
      setStage('confirm');
      return;
    }

    if (stage === 'confirm') {
      setStage('status');
    }
  }

  function handleBackOrCancel() {
    if (stage === 'status') {
      setStage('amount');
      setWithdrawalType(null);
      setWithdrawAmount('');
      setBankDetails(initialBankDetails);
      return;
    }

    if (stage === 'confirm') {
      setStage('bank');
      return;
    }

    if (stage === 'bank') {
      setStage('amount');
      setWithdrawalType(null);
    }
  }

  function renderAmountStage() {
    return (
      <>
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
                value={formatGbp(AVAILABLE_BALANCE)}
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
                onChange={(event) => setWithdrawAmount(event.target.value)}
                placeholder={'0.00'}
                required={true}
                type={'number'}
                value={withdrawAmount}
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

        <div className={'mt-5 flex flex-col gap-2 border-b border-[#e4e4e4] pb-4 text-sm text-[#52565f] sm:text-base'}>
          <div className={'flex items-center justify-between gap-4'}>
            <span>BTC/USD</span>
            <span className={'font-medium text-black'}>1 BTC = {BTC_USD_RATE} USD</span>
          </div>
          <div className={'flex items-center justify-between gap-4'}>
            <span>USD/GBP</span>
            <span className={'font-medium text-black'}>1 USD = {USD_GBP_RATE} GBP</span>
          </div>
        </div>
      </>
    );
  }

  function renderBankStage() {
    return (
      <div className={'rounded-[24px] border border-[#d6d6d6] p-5 sm:p-6'}>
        <div>
          <p className={'text-sm font-medium uppercase tracking-[0.16em] text-[#6374df]'}>International wire</p>
          <h2 className={'mt-2 text-2xl font-semibold tracking-[-0.4px]'}>Add banking information</h2>
          <p className={'mt-2 text-sm leading-6 text-[#52565f]'}>
            Enter the recipient bank details for the fiat withdrawal. The recipient name is locked to your verified
            profile.
          </p>
        </div>

        <div className={'mt-5 grid gap-4'}>
          <div className={'grid gap-2'}>
            <Label htmlFor={'account-name'}>Account holder</Label>
            <Input id={'account-name'} readOnly={true} value={ACCOUNT_NAME} />
          </div>
          <div className={'grid gap-2 sm:grid-cols-2'}>
            <div className={'grid gap-2'}>
              <Label htmlFor={'country'}>Country</Label>
              <Input
                id={'country'}
                onChange={handleBankDetailChange('country')}
                required={true}
                value={bankDetails.country}
              />
            </div>
            <div className={'grid gap-2'}>
              <Label htmlFor={'bank-name'}>Bank name</Label>
              <Input
                id={'bank-name'}
                onChange={handleBankDetailChange('bankName')}
                required={true}
                value={bankDetails.bankName}
              />
            </div>
          </div>
          <div className={'grid gap-2 sm:grid-cols-2'}>
            <div className={'grid gap-2'}>
              <Label htmlFor={'swift-code'}>SWIFT code</Label>
              <Input
                id={'swift-code'}
                onChange={handleBankDetailChange('swiftCode')}
                required={true}
                value={bankDetails.swiftCode}
              />
            </div>
            <div className={'grid gap-2'}>
              <Label htmlFor={'account-number'}>Account number</Label>
              <Input
                id={'account-number'}
                onChange={handleBankDetailChange('accountNumber')}
                required={true}
                value={bankDetails.accountNumber}
              />
            </div>
          </div>
          <div className={'grid gap-2'}>
            <Label htmlFor={'iban'}>IBAN / routing reference</Label>
            <Input id={'iban'} onChange={handleBankDetailChange('iban')} required={true} value={bankDetails.iban} />
          </div>
          <div className={'grid gap-2'}>
            <Label htmlFor={'bank-address'}>Bank address</Label>
            <Input
              id={'bank-address'}
              onChange={handleBankDetailChange('bankAddress')}
              required={true}
              value={bankDetails.bankAddress}
            />
          </div>
        </div>
      </div>
    );
  }

  function renderConfirmStage() {
    const rows = [
      ['Amount requested', formatGbp(numericAmount)],
      ['Transfer fee (5%)', formatGbp(fee)],
      ['Total balance debit', formatGbp(totalDebit)],
      ['Balance after withdrawal', formatGbp(balanceAfterWithdrawal)],
      ['Transfer type', withdrawalType === 'fiat' ? 'Balance to FIAT' : 'Balance to crypto'],
      ['Bank', bankDetails.bankName],
      ['Recipient', ACCOUNT_NAME],
      ['SWIFT code', bankDetails.swiftCode],
    ];

    return (
      <div className={'rounded-[24px] border border-[#d6d6d6] p-5 sm:p-6'}>
        <p className={'text-sm font-medium uppercase tracking-[0.16em] text-[#6374df]'}>Review</p>
        <h2 className={'mt-2 text-2xl font-semibold tracking-[-0.4px]'}>Confirm withdrawal</h2>
        <div className={'mt-5 divide-y divide-[#e4e4e4] rounded-[20px] bg-[#f7f7f8] px-4'}>
          {rows.map(([label, value]) => (
            <div className={'flex items-center justify-between gap-4 py-3 text-sm'} key={label}>
              <span className={'text-[#52565f]'}>{label}</span>
              <span className={'text-right font-semibold text-black'}>{value}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function renderStatusStage() {
    return (
      <div className={'rounded-[24px] border border-[#d6d6d6] p-5 sm:p-6'}>
        <div className={'rounded-[20px] bg-[#fff8e5] p-4 text-[#6f5200]'}>
          <p className={'text-sm font-semibold uppercase tracking-[0.16em]'}>Pending</p>
          <h2 className={'mt-2 text-2xl font-semibold tracking-[-0.4px] text-black'}>Transfer is being processed</h2>
        </div>
        <div className={'mt-5 grid gap-3 text-sm'}>
          <div className={'flex justify-between gap-4'}>
            <span className={'text-[#52565f]'}>Amount sent</span>
            <span className={'font-semibold'}>{formatGbp(numericAmount)}</span>
          </div>
          <div className={'flex justify-between gap-4'}>
            <span className={'text-[#52565f]'}>Fee charged</span>
            <span className={'font-semibold'}>{formatGbp(fee)}</span>
          </div>
          <div className={'flex justify-between gap-4'}>
            <span className={'text-[#52565f]'}>Destination bank</span>
            <span className={'font-semibold'}>{bankDetails.bankName}</span>
          </div>
        </div>
        <div
          className={'mt-5 rounded-[18px] border border-[#d6d6d6] bg-[#f7f7f8] p-4 text-sm leading-6 text-[#52565f]'}
        >
          <p className={'font-semibold text-black'}>Disclaimer</p>
          <p className={'mt-1'}>
            This temporary status panel is for review only. International transfers can require additional compliance
            checks, bank holidays may change settlement windows, and support may request extra documents before release.
          </p>
        </div>
      </div>
    );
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
            'w-full max-w-[560px] overflow-hidden rounded-[28px] border border-white/10 bg-white p-4 text-black shadow-[0_24px_80px_rgba(0,0,0,0.18)] sm:p-5'
          }
          onSubmit={handleSubmit}
        >
          {stage === 'amount' && renderAmountStage()}
          {stage === 'bank' && renderBankStage()}
          {stage === 'confirm' && renderConfirmStage()}
          {stage === 'status' && renderStatusStage()}

          <div className={'mt-5 grid gap-3 sm:grid-cols-2'}>
            {stage === 'amount' ? (
              <>
                <Button
                  disabled={!canContinue}
                  type={'submit'}
                  className={'h-14 rounded-full bg-black text-base font-semibold text-white hover:bg-black/90'}
                >
                  Convert to FIAT
                </Button>
                <Button
                  disabled={!canContinue}
                  type={'button'}
                  onClick={() => setWithdrawalType('crypto')}
                  className={'h-14 rounded-full bg-[#6374df] text-base font-semibold text-white hover:bg-[#5668d8]'}
                >
                  Convert to crypto
                </Button>
              </>
            ) : (
              <>
                <Button
                  type={'button'}
                  onClick={handleBackOrCancel}
                  className={'h-14 rounded-full bg-black text-base font-semibold text-white hover:bg-black/90'}
                >
                  {stage === 'status' ? 'Cancel' : 'Back'}
                </Button>
                <Button
                  disabled={!canContinue}
                  type={stage === 'status' ? 'button' : 'submit'}
                  className={'h-14 rounded-full bg-[#6374df] text-base font-semibold text-white hover:bg-[#5668d8]'}
                >
                  {stage === 'bank' ? 'Next' : stage === 'confirm' ? 'Confirm' : 'Share receipt'}
                </Button>
              </>
            )}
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

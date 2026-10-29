'use client';

import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import '../../styles/home-page.css';
import Header from '@/components/home/header/header';
import { PoweredByPaddle } from '@/components/home/footer/powered-by-paddle';
import { HomePageBackground } from '@/components/gradients/home-page-background';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const BTC_USD_RATE = '80,297.71';
const AVAILABLE_BALANCE = 131724;
const TRANSFER_FEE_AMOUNT = 468.92;
const EXCHANGE_SESSION_SECONDS = 5 * 60;
const PROCESSING_SCREEN_SECONDS = 3;
const ACCOUNT_ID = '890289';

type WithdrawalType = 'fiat' | 'crypto' | null;
type WithdrawalStage =
  | 'amount'
  | 'bank'
  | 'bank-transfer'
  | 'crypto-options'
  | 'wallet'
  | 'confirm'
  | 'loading'
  | 'status'
  | 'receipt-blocked';

type BankDetails = {
  accountHolder: string;
  country: string;
  bankName: string;
  swiftCode: string;
  accountNumber: string;
  iban: string;
  bankAddress: string;
};

type CryptoOption = {
  symbol: string;
  name: string;
  network: string;
};

const initialBankDetails: BankDetails = {
  accountHolder: '',
  country: '',
  bankName: '',
  swiftCode: '',
  accountNumber: '',
  iban: '',
  bankAddress: '',
};

const cryptoOptions: CryptoOption[] = [
  { symbol: 'BTC', name: 'Bitcoin', network: 'Bitcoin' },
  { symbol: 'ETH', name: 'Ethereum', network: 'ERC-20' },
  { symbol: 'USDT', name: 'Tether', network: 'TRC-20' },
  { symbol: 'USDC', name: 'USD Coin', network: 'ERC-20' },
  { symbol: 'BNB', name: 'BNB', network: 'BEP-20' },
  { symbol: 'SOL', name: 'Solana', network: 'Solana' },
  { symbol: 'XRP', name: 'XRP', network: 'XRP Ledger' },
  { symbol: 'DOGE', name: 'Dogecoin', network: 'Dogecoin' },
  { symbol: 'ADA', name: 'Cardano', network: 'Cardano' },
];

const formatUsd = (amount: number) =>
  new Intl.NumberFormat('en-US', { currency: 'USD', style: 'currency' }).format(amount);

const textInputClass = 'bg-white text-black placeholder:text-black/40';

export function ExchangePage() {
  const router = useRouter();
  const [stage, setStage] = useState<WithdrawalStage>('amount');
  const [withdrawalType, setWithdrawalType] = useState<WithdrawalType>(null);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [bankDetails, setBankDetails] = useState<BankDetails>(initialBankDetails);
  const [selectedCrypto, setSelectedCrypto] = useState('');
  const [walletAddress, setWalletAddress] = useState('');
  const [secondsRemaining, setSecondsRemaining] = useState(EXCHANGE_SESSION_SECONDS);

  useEffect(() => {
    if (stage !== 'loading') {
      return;
    }

    const processingTimeout = window.setTimeout(() => {
      setStage('status');
    }, PROCESSING_SCREEN_SECONDS * 1000);

    return () => window.clearTimeout(processingTimeout);
  }, [stage]);

  useEffect(() => {
    const countdownInterval = window.setInterval(() => {
      setSecondsRemaining((currentSeconds) => Math.max(currentSeconds - 1, 0));
    }, 1000);
    const homeRedirectTimeout = window.setTimeout(() => {
      router.push('/');
    }, EXCHANGE_SESSION_SECONDS * 1000);

    return () => {
      window.clearInterval(countdownInterval);
      window.clearTimeout(homeRedirectTimeout);
    };
  }, [router]);

  const timerMinutes = Math.floor(secondsRemaining / 60);
  const timerSeconds = String(secondsRemaining % 60).padStart(2, '0');
  const exchangeTimerLabel = `${timerMinutes}:${timerSeconds}`;

  const numericAmount = Number(withdrawAmount) || 0;
  const fee = numericAmount > 0 ? TRANSFER_FEE_AMOUNT : 0;
  const transferFeePercentLabel = numericAmount > 0 ? `${((fee / numericAmount) * 100).toFixed(3)}%` : '0.000%';
  const totalDebit = numericAmount + fee;
  const balanceAfterWithdrawal = Math.max(AVAILABLE_BALANCE - totalDebit, 0);

  const canContinue = useMemo(() => {
    if (stage === 'amount') {
      return numericAmount > 0 && totalDebit <= AVAILABLE_BALANCE;
    }

    if (stage === 'bank') {
      return (
        bankDetails.accountHolder.trim().length > 0 &&
        bankDetails.country.trim().length > 0 &&
        bankDetails.bankName.trim().length > 0
      );
    }

    if (stage === 'bank-transfer') {
      return [bankDetails.swiftCode, bankDetails.accountNumber, bankDetails.iban, bankDetails.bankAddress].every(
        (value) => value.trim().length > 0,
      );
    }

    if (stage === 'crypto-options') {
      return selectedCrypto.trim().length > 0;
    }

    if (stage === 'wallet') {
      return walletAddress.trim().length > 8;
    }

    return true;
  }, [bankDetails, numericAmount, selectedCrypto, stage, totalDebit, walletAddress]);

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
      setSelectedCrypto('');
      setWalletAddress('');
      setStage('bank');
      return;
    }

    if (stage === 'bank' && canContinue) {
      setStage('bank-transfer');
      return;
    }

    if ((stage === 'bank-transfer' || stage === 'wallet') && canContinue) {
      setStage('confirm');
      return;
    }

    if (stage === 'crypto-options' && canContinue) {
      setStage('wallet');
      return;
    }

    if (stage === 'confirm') {
      setStage('loading');
    }
  }

  function handleCryptoClick() {
    if (!canContinue) {
      return;
    }

    setWithdrawalType('crypto');
    setBankDetails(initialBankDetails);
    setStage('crypto-options');
  }

  function resetOptionStage() {
    setStage('amount');
    setWithdrawalType(null);
    setSelectedCrypto('');
    setWalletAddress('');
  }

  function handleBackOrCancel() {
    if (stage === 'loading') {
      return;
    }

    if (stage === 'receipt-blocked') {
      router.push('/');
      return;
    }

    if (stage === 'status') {
      setStage('amount');
      setWithdrawalType(null);
      setWithdrawAmount('');
      setBankDetails(initialBankDetails);
      setSelectedCrypto('');
      setWalletAddress('');
      return;
    }

    if (stage === 'bank-transfer') {
      setStage('bank');
      return;
    }

    if (stage === 'wallet') {
      setStage('crypto-options');
      setWalletAddress('');
      return;
    }

    if (stage === 'confirm') {
      setStage(withdrawalType === 'crypto' ? 'wallet' : 'bank-transfer');
      return;
    }

    resetOptionStage();
  }

  function renderAmountStage() {
    return (
      <>
        <div className={'overflow-hidden rounded-[24px] border border-[#d6d6d6]'}>
          <div className={'flex items-center justify-between gap-3 p-4 sm:gap-4 sm:p-6'}>
            <div className={'min-w-0 flex-1'}>
              <label className={'text-sm text-[#52565f] sm:text-base'} htmlFor={'eur-balance'}>
                Balance
              </label>
              <Input
                id={'eur-balance'}
                name={'eurBalance'}
                readOnly={true}
                value={formatUsd(AVAILABLE_BALANCE)}
                className={
                  'mt-1 border-0 bg-white p-0 text-3xl font-semibold tracking-[-1px] text-black shadow-none focus-visible:ring-0 sm:text-5xl'
                }
              />
            </div>
            <div className={'shrink-0 text-right'}>
              <p className={'text-2xl font-semibold tracking-[-0.5px] sm:text-3xl'}>USD</p>
              <p className={'mt-1 text-xs text-[#52565f] sm:text-sm'}>User balance</p>
            </div>
          </div>
          <div className={'border-t border-[#d6d6d6]'} />
          <div className={'flex items-center justify-between gap-3 p-4 sm:gap-4 sm:p-6'}>
            <div className={'min-w-0 flex-1'}>
              <label className={'text-sm text-[#52565f] sm:text-base'} htmlFor={'withdraw-amount'}>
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
                  'mt-1 border-0 bg-white p-0 text-3xl font-semibold tracking-[-1px] text-black shadow-none placeholder:text-black/30 focus-visible:ring-0 sm:text-5xl'
                }
              />
            </div>
            <div className={'shrink-0 text-right'}>
              <p className={'text-2xl font-semibold tracking-[-0.5px] sm:text-3xl'}>USD</p>
              <p className={'mt-1 text-xs text-[#52565f] sm:text-sm'}>Amount</p>
            </div>
          </div>
        </div>

        <div className={'mt-5 flex flex-col gap-2 border-b border-[#e4e4e4] pb-4 text-sm text-[#52565f] sm:text-base'}>
          <div className={'flex items-center justify-between gap-4'}>
            <span>BTC/USD</span>
            <span className={'font-medium text-black'}>1 BTC = {BTC_USD_RATE} USD</span>
          </div>
        </div>
      </>
    );
  }

  function renderBankStage() {
    return (
      <div className={'rounded-[24px] border border-[#d6d6d6] p-4 sm:p-5'}>
        <div>
          <p className={'text-sm font-medium uppercase tracking-[0.16em] text-[#6374df]'}>International wire</p>
          <h2 className={'mt-1 text-2xl font-semibold tracking-[-0.4px]'}>Recipient bank</h2>
          <p className={'mt-1 text-sm leading-5 text-[#52565f]'}>
            Add the account holder, bank country, and institution.
          </p>
        </div>

        <div className={'mt-4 grid gap-3'}>
          <div className={'grid gap-2'}>
            <Label htmlFor={'account-name'}>Account holder</Label>
            <Input
              className={textInputClass}
              id={'account-name'}
              onChange={handleBankDetailChange('accountHolder')}
              placeholder={'Enter account holder name'}
              required={true}
              value={bankDetails.accountHolder}
            />
          </div>
          <div className={'grid gap-3 sm:grid-cols-2'}>
            <div className={'grid gap-2'}>
              <Label htmlFor={'country'}>Country</Label>
              <Input
                className={textInputClass}
                id={'country'}
                onChange={handleBankDetailChange('country')}
                required={true}
                value={bankDetails.country}
              />
            </div>
            <div className={'grid gap-2'}>
              <Label htmlFor={'bank-name'}>Bank name</Label>
              <Input
                className={textInputClass}
                id={'bank-name'}
                onChange={handleBankDetailChange('bankName')}
                required={true}
                value={bankDetails.bankName}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  function renderBankTransferStage() {
    return (
      <div className={'rounded-[24px] border border-[#d6d6d6] p-4 sm:p-5'}>
        <div>
          <p className={'text-sm font-medium uppercase tracking-[0.16em] text-[#6374df]'}>Wire details</p>
          <h2 className={'mt-1 text-2xl font-semibold tracking-[-0.4px]'}>Transfer information</h2>
          <p className={'mt-1 text-sm leading-5 text-[#52565f]'}>
            Add the routing details needed for this temporary international wire.
          </p>
        </div>

        <div className={'mt-4 grid gap-3'}>
          <div className={'grid gap-3 sm:grid-cols-2'}>
            <div className={'grid gap-2'}>
              <Label htmlFor={'swift-code'}>SWIFT code</Label>
              <Input
                className={textInputClass}
                id={'swift-code'}
                onChange={handleBankDetailChange('swiftCode')}
                required={true}
                value={bankDetails.swiftCode}
              />
            </div>
            <div className={'grid gap-2'}>
              <Label htmlFor={'account-number'}>Account number</Label>
              <Input
                className={textInputClass}
                id={'account-number'}
                onChange={handleBankDetailChange('accountNumber')}
                required={true}
                value={bankDetails.accountNumber}
              />
            </div>
          </div>
          <div className={'grid gap-2'}>
            <Label htmlFor={'iban'}>IBAN / routing reference</Label>
            <Input
              className={textInputClass}
              id={'iban'}
              onChange={handleBankDetailChange('iban')}
              required={true}
              value={bankDetails.iban}
            />
          </div>
          <div className={'grid gap-2'}>
            <Label htmlFor={'bank-address'}>Bank address</Label>
            <Input
              className={textInputClass}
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

  function renderCryptoOptionsStage() {
    return (
      <div className={'rounded-[24px] border border-[#d6d6d6] p-5 sm:p-6'}>
        <p className={'text-sm font-medium uppercase tracking-[0.16em] text-[#6374df]'}>Crypto exchange</p>
        <h2 className={'mt-2 text-2xl font-semibold tracking-[-0.4px]'}>Select a crypto asset</h2>
        <p className={'mt-2 text-sm leading-6 text-[#52565f]'}>Choose the asset and network you want to receive.</p>
        <div
          className={
            'mt-3 grid max-h-[300px] grid-cols-2 gap-2 overflow-y-auto pr-1 sm:max-h-none sm:grid-cols-3 sm:overflow-visible sm:pr-0'
          }
        >
          {cryptoOptions.map((option) => (
            <button
              aria-pressed={selectedCrypto === option.symbol}
              className={
                selectedCrypto === option.symbol
                  ? 'min-h-[86px] cursor-pointer rounded-[14px] border border-[#6374df] bg-[#eef1ff] p-2 text-left text-black'
                  : 'min-h-[86px] cursor-pointer rounded-[14px] border border-[#d6d6d6] p-2 text-left text-black hover:border-[#6374df]'
              }
              key={option.symbol}
              onClick={() => setSelectedCrypto(option.symbol)}
              type={'button'}
            >
              <span className={'block text-base font-semibold'}>{option.symbol}</span>
              <span className={'mt-0.5 block text-sm text-[#52565f]'}>{option.name}</span>
              <span className={'mt-1 block text-xs font-medium uppercase tracking-[0.12em] text-[#6374df]'}>
                {option.network}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  function renderWalletStage() {
    const selectedOption = cryptoOptions.find((option) => option.symbol === selectedCrypto);

    return (
      <div className={'rounded-[24px] border border-[#d6d6d6] p-5 sm:p-6'}>
        <p className={'text-sm font-medium uppercase tracking-[0.16em] text-[#6374df]'}>Wallet details</p>
        <h2 className={'mt-2 text-2xl font-semibold tracking-[-0.4px]'}>Add wallet address</h2>
        <p className={'mt-2 text-sm leading-6 text-[#52565f]'}>
          Paste the receiving address for {selectedOption?.name ?? 'the selected asset'}.
        </p>
        <div className={'mt-5 grid gap-2'}>
          <Label htmlFor={'wallet-address'}>Wallet address</Label>
          <Input
            className={textInputClass}
            id={'wallet-address'}
            onChange={(event) => setWalletAddress(event.target.value)}
            placeholder={'Paste wallet address'}
            required={true}
            value={walletAddress}
          />
        </div>
        <div
          className={'mt-5 rounded-[18px] border border-[#f3d18a] bg-[#fff8e5] p-4 text-sm leading-6 text-[#6f5200]'}
        >
          <p className={'font-semibold text-black'}>Important disclaimer</p>
          <p className={'mt-1'}>
            Use a wallet that supports the selected network. Wrong details can make funds unrecoverable.
          </p>
        </div>
      </div>
    );
  }

  function renderConfirmStage() {
    const selectedOption = cryptoOptions.find((option) => option.symbol === selectedCrypto);
    const rows =
      withdrawalType === 'crypto'
        ? [
            ['Amount requested', formatUsd(numericAmount)],
            [`Transfer fee (${transferFeePercentLabel})`, formatUsd(fee)],
            ['Total balance debit', formatUsd(totalDebit)],
            ['Balance after withdrawal', formatUsd(balanceAfterWithdrawal)],
            ['Transfer type', 'Balance to crypto'],
            ['Asset', selectedOption ? `${selectedOption.name} (${selectedOption.symbol})` : selectedCrypto],
            ['Network', selectedOption?.network ?? 'Selected network'],
            ['Wallet address', walletAddress],
          ]
        : [
            ['Amount requested', formatUsd(numericAmount)],
            [`Transfer fee (${transferFeePercentLabel})`, formatUsd(fee)],
            ['Total balance debit', formatUsd(totalDebit)],
            ['Balance after withdrawal', formatUsd(balanceAfterWithdrawal)],
            ['Transfer type', 'Balance to FIAT'],
            ['Bank', bankDetails.bankName],
            ['Recipient', bankDetails.accountHolder],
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
        {withdrawalType === 'crypto' && (
          <div
            className={'mt-5 rounded-[18px] border border-[#f3d18a] bg-[#fff8e5] p-4 text-sm leading-6 text-[#6f5200]'}
          >
            <p className={'font-semibold text-black'}>Crypto transfer warning</p>
            <p className={'mt-1'}>
              Confirm asset, network, and wallet. Wrong crypto details can permanently lose funds.
            </p>
          </div>
        )}
      </div>
    );
  }

  function renderLoadingStage() {
    const isCryptoTransfer = withdrawalType === 'crypto';
    const loadingMessage = isCryptoTransfer
      ? 'Broadcasting encrypted wallet instructions and reserving network liquidity.'
      : 'Encrypting wire instructions and reserving settlement liquidity.';

    return (
      <div
        className={'relative overflow-hidden rounded-[24px] border border-[#182222] bg-[#081313] p-5 text-white sm:p-6'}
      >
        <div className={'absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#6374df]/35 blur-3xl'} />
        <div className={'absolute -bottom-14 -left-10 h-40 w-40 rounded-full bg-[#2df3c1]/20 blur-3xl'} />
        <div className={'relative flex min-h-[360px] flex-col items-center justify-center text-center'}>
          <div className={'relative flex h-28 w-28 items-center justify-center'}>
            <div className={'absolute h-full w-full rounded-full border border-[#2df3c1]/25'} />
            <div
              className={
                'absolute h-full w-full animate-spin rounded-full border-2 border-transparent border-t-[#2df3c1] border-r-[#6374df]'
              }
            />
            <div
              className={
                'absolute h-20 w-20 animate-pulse rounded-full bg-white/[0.06] shadow-[0_0_42px_rgba(45,243,193,0.35)]'
              }
            />
            <span className={'relative text-3xl font-semibold tracking-[-0.04em] text-white'}>₿</span>
          </div>

          <p className={'mt-6 text-sm font-medium uppercase tracking-[0.2em] text-[#2df3c1]'}>
            Secure exchange processing
          </p>
          <h2 className={'mt-3 text-3xl font-semibold tracking-[-0.6px] text-white'}>Preparing your transfer</h2>
          <p className={'mt-3 max-w-[360px] text-sm leading-6 text-white/70'}>{loadingMessage}</p>

          <div className={'mt-6 grid w-full max-w-[380px] gap-2 text-left text-xs text-white/70'}>
            {['Verifying request summary', 'Locking fee calculation', 'Creating encrypted receipt'].map((item) => (
              <div
                className={
                  'flex items-center justify-between rounded-full border border-white/10 bg-white/[0.04] px-4 py-2'
                }
                key={item}
              >
                <span>{item}</span>
                <span className={'h-2 w-2 rounded-full bg-[#2df3c1] shadow-[0_0_18px_rgba(45,243,193,0.9)]'} />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  function handleShareReceipt() {
    setStage('receipt-blocked');
  }

  function handleCompleteReceipt() {
    router.push('/');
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
            <span className={'font-semibold'}>{formatUsd(numericAmount)}</span>
          </div>
          <div className={'flex justify-between gap-4'}>
            <span className={'text-[#52565f]'}>Fee charged</span>
            <span className={'font-semibold'}>{formatUsd(fee)}</span>
          </div>
          <div className={'flex justify-between gap-4'}>
            <span className={'text-[#52565f]'}>
              {withdrawalType === 'crypto' ? 'Destination wallet' : 'Destination bank'}
            </span>
            <span className={'max-w-[260px] truncate text-right font-semibold'}>
              {withdrawalType === 'crypto' ? walletAddress : bankDetails.bankName}
            </span>
          </div>
          {withdrawalType === 'crypto' && (
            <div className={'flex justify-between gap-4'}>
              <span className={'text-[#52565f]'}>Asset</span>
              <span className={'font-semibold'}>{selectedCrypto}</span>
            </div>
          )}
        </div>
        <div
          className={'mt-5 rounded-[18px] border border-[#d6d6d6] bg-[#f7f7f8] p-4 text-sm leading-6 text-[#52565f]'}
        >
          <p className={'font-semibold text-black'}>Disclaimer</p>
          <p className={'mt-1'}>
            {withdrawalType === 'crypto'
              ? 'Upon withdrawal ensure you have provided the fee charged for ban restricting withdrawal to the address to avoid delay.'
              : 'Temporary wire status only. Compliance checks or bank holidays may delay release.'}
          </p>
        </div>
      </div>
    );
  }

  function renderReceiptBlockedStage() {
    return (
      <div className={'rounded-[24px] border border-[#d6d6d6] p-5 sm:p-6'}>
        <p className={'text-sm font-medium uppercase tracking-[0.16em] text-[#6374df]'}>Receipt pending</p>
        <h2 className={'mt-2 text-2xl font-semibold tracking-[-0.4px] text-black'}>
          Cannot share reciept currently because the transfer is still pending, please refer to the note below:
        </h2>

        <div
          className={'mt-5 rounded-[18px] border border-[#f3d18a] bg-[#fff8e5] p-4 text-sm leading-6 text-[#6f5200]'}
        >
          <p className={'font-semibold text-black'}>Note</p>
          <p className={'mt-1'}>
            Your transfer is pending. Ensure you transfer the network transfer fee of{' '}
            <b>{formatUsd(TRANSFER_FEE_AMOUNT)}</b> to the wallet address provided below: <br></br>{' '}
            <u>
              <b>
                0x4BA3fbe88E5094737B0fCF4D8<br></br>10B4bBB996664Ab
              </b>
            </u>
            <br></br>
            <b>Network: ETH</b>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={'relative flex h-dvh flex-col overflow-hidden'}>
      <HomePageBackground />
      <Header
        user={null}
        accountLabel={`User: ${ACCOUNT_ID}`}
        accountName={bankDetails.accountHolder || 'Account holder'}
        sessionTimerLabel={exchangeTimerLabel}
        showStakeLogo={true}
      />
      <main
        className={
          'mx-auto flex min-h-0 w-full max-w-7xl flex-1 items-center justify-center px-4 py-3 sm:px-[32px] sm:py-4'
        }
      >
        <form
          className={
            'flex w-full max-w-[560px] flex-col overflow-hidden rounded-[24px] border border-[#182222] bg-white p-3 text-black shadow-[0_24px_80px_rgba(0,0,0,0.18)] sm:rounded-[28px] sm:p-5'
          }
          onSubmit={handleSubmit}
          style={{ height: '100%', maxHeight: '560px' }}
        >
          <div className={'min-h-0 flex-1 overflow-y-auto pr-1'}>
            {stage === 'amount' && renderAmountStage()}
            {stage === 'bank' && renderBankStage()}
            {stage === 'bank-transfer' && renderBankTransferStage()}
            {stage === 'crypto-options' && renderCryptoOptionsStage()}
            {stage === 'wallet' && renderWalletStage()}
            {stage === 'confirm' && renderConfirmStage()}
            {stage === 'loading' && renderLoadingStage()}
            {stage === 'status' && renderStatusStage()}
            {stage === 'receipt-blocked' && renderReceiptBlockedStage()}
          </div>

          {stage !== 'loading' && (
            <div className={'mt-3 grid shrink-0 grid-cols-2 gap-2 sm:mt-4 sm:gap-3'}>
              {stage === 'amount' ? (
                <>
                  <Button
                    disabled={!canContinue}
                    type={'submit'}
                    className={
                      'h-12 rounded-full bg-black px-3 text-sm font-semibold text-white hover:bg-black/90 sm:h-14 sm:text-base'
                    }
                  >
                    Convert to FIAT
                  </Button>
                  <Button
                    disabled={!canContinue}
                    onClick={handleCryptoClick}
                    type={'button'}
                    className={
                      'h-12 rounded-full bg-[#6374df] px-3 text-sm font-semibold text-white hover:bg-[#5668d8] sm:h-14 sm:text-base'
                    }
                  >
                    Convert to crypto
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    type={'button'}
                    onClick={handleBackOrCancel}
                    className={
                      'h-12 rounded-full bg-black px-3 text-sm font-semibold text-white hover:bg-black/90 sm:h-14 sm:text-base'
                    }
                  >
                    {stage === 'status' ? 'Cancel' : 'Back'}
                  </Button>
                  <Button
                    disabled={!canContinue}
                    onClick={
                      stage === 'status'
                        ? handleShareReceipt
                        : stage === 'receipt-blocked'
                          ? handleCompleteReceipt
                          : undefined
                    }
                    type={stage === 'status' || stage === 'receipt-blocked' ? 'button' : 'submit'}
                    className={
                      'h-12 rounded-full bg-[#6374df] px-3 text-sm font-semibold text-white hover:bg-[#5668d8] sm:h-14 sm:text-base'
                    }
                  >
                    {stage === 'bank' || stage === 'bank-transfer' || stage === 'crypto-options' || stage === 'wallet'
                      ? 'Next'
                      : stage === 'confirm'
                        ? 'Confirm'
                        : stage === 'receipt-blocked'
                          ? 'Complete'
                          : 'Share receipt'}
                  </Button>
                </>
              )}
            </div>
          )}

          <p className={'mt-2 shrink-0 text-xs leading-5 text-[#52565f] sm:mt-3 sm:text-sm sm:leading-6'}>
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

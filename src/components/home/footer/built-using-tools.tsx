import Image from 'next/image';

export function BuiltUsingTools() {
  return (
    <div className={'mx-auto max-w-7xl text-center px-8 mt-24 mb-24'}>
      <div
        className={
          'mx-auto inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-muted-foreground shadow-[0_0_40px_rgba(117,173,255,0.08)] backdrop-blur'
        }
      >
        Wallet partners
      </div>
      <div className={'mt-8 flex flex-row flex-wrap items-center justify-center gap-6'}>
        <Image
          src={'/MetaMask_Symbol_6.svg'}
          alt={'MetaMask'}
          width={48}
          height={48}
          className={'h-12 w-auto object-contain opacity-90'}
        />
        <span aria-hidden="true" className={'h-8 w-px bg-white/15'} />
        <Image
          src={'/trustwallet.svg'}
          alt={'Trust Wallet'}
          width={154}
          height={44}
          className={'h-12 w-auto object-contain opacity-90'}
        />
      </div>
    </div>
  );
}

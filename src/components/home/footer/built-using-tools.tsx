import Image from 'next/image';

const partners = [
  { name: 'MetaMask', src: '/MetaMask_Symbol_6.svg', width: 48, height: 48 },
  { name: 'Trust Wallet', src: '/trustwallet.svg', width: 154, height: 44 },
];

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
      <div className={'flex flex-row flex-wrap gap-6 justify-center items-center mt-8'}>
        {partners.map((partner, index) => (
          <div key={partner.name} className={'flex items-center gap-6'}>
            {index > 0 ? <span aria-hidden="true" className={'h-8 w-px bg-white/15'} /> : null}
            <Image
              src={partner.src}
              alt={partner.name}
              width={partner.width}
              height={partner.height}
              className={'h-12 w-auto object-contain opacity-90'}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

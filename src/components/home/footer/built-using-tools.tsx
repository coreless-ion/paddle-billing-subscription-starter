import Image from 'next/image';

const partners = [
  { name: 'MetaMask', src: '/MetaMask_Symbol_6.svg', width: 48, height: 48 },
  { name: 'Trust Wallet', src: '/trustwallet.svg', width: 154, height: 44 },
];

export function BuiltUsingTools() {
  return (
    <div className={'mx-auto max-w-7xl text-center px-8 mt-24 mb-24'}>
      <span className={'text-base text-muted-foreground'}>Wallet partners</span>
      <div className={'flex flex-row flex-wrap gap-10 justify-center md:justify-between items-center mt-8 md:gap-1'}>
        {partners.map((partner) => (
          <Image
            key={partner.name}
            src={partner.src}
            alt={partner.name}
            width={partner.width}
            height={partner.height}
            className={'h-12 w-auto object-contain opacity-90'}
          />
        ))}
      </div>
    </div>
  );
}

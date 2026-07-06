import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

export function PoweredByPaddle() {
  return (
    <>
      <Separator className={'footer-border'} />
      <div
        className={
          'flex flex-col justify-center items-center gap-2 text-muted-foreground text-sm leading-[14px] py-[24px]'
        }
      >
        <div className={'flex justify-center items-center gap-2 text-center'}>
          <span className={'text-sm leading-[20px]'}>
            Paynis Private Exchange — private crypto-to-FIAT and FIAT-to-crypto exchange platform. Registered in the
            United States as Paynis PE LLC and regulated by Fintrack.
          </span>
        </div>
        <div className={'flex justify-center items-center gap-2 flex-wrap md:flex-nowrap'}>
          <Link className={'text-sm leading-[14px]'} href={'/terms'}>
            Terms and Conditions
          </Link>
          <Link className={'text-sm leading-[14px]'} href={'/privacy'}>
            Privacy Policy
          </Link>
        </div>
      </div>
    </>
  );
}

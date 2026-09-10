import Link from 'next/link';
import { User } from '@supabase/supabase-js';
import Image from 'next/image';
import { CircleUserRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface Props {
  user: User | null;
  accountLabel?: string;
  accountName?: string;
  sessionTimerLabel?: string;
  showStakeLogo?: boolean;
}

export default function Header({
  user,
  accountLabel,
  accountName = 'Jacob Schell',
  sessionTimerLabel,
  showStakeLogo = false,
}: Props) {
  return (
    <nav>
      <div className="mx-auto max-w-7xl relative px-[32px] py-[18px] flex items-center justify-between">
        <div className="flex flex-1 items-center justify-start">
          <Link className="flex items-center gap-3" href={'/'}>
            <span className="flex items-center gap-2">
              <Image
                className="block h-10 w-10 shrink-0"
                src="/whitelogo.svg"
                width={40}
                height={40}
                alt="Paynis Private Exchange"
              />
              <span className="flex flex-col leading-none text-primary">
                <span className="text-xl font-semibold tracking-[-0.02em]">Paynis</span>
                <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.12em] text-primary/70">
                  Private Exchange
                </span>
              </span>
            </span>
            {showStakeLogo ? (
              <>
                <span aria-hidden={true} className="h-10 w-px bg-primary/35" />
                <Image
                  className="h-10 w-[105px] shrink-0 text-primary"
                  src="https://punter2pro.com/wp-content/uploads/2025/10/Stake.com-Logo-300x150.png"
                  width={300}
                  height={150}
                  alt="Stake.com"
                  unoptimized={true}
                />
              </>
            ) : null}
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end">
          <div className="flex items-center space-x-4">
            {sessionTimerLabel ? (
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 font-mono text-sm font-medium text-primary">
                {sessionTimerLabel}
              </span>
            ) : null}
            {accountLabel ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild={true}>
                  <Button variant={'secondary'} className={'gap-2'}>
                    <CircleUserRound className={'h-4 w-4'} />
                    {accountLabel}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align={'end'} className={'min-w-[220px] border-white/10 bg-[#182222] text-white'}>
                  <DropdownMenuLabel className={'font-medium'}>{accountName}</DropdownMenuLabel>
                  <DropdownMenuSeparator className={'bg-white/10'} />
                  <DropdownMenuItem asChild={true} className={'cursor-pointer focus:bg-white/10 focus:text-white'}>
                    <Link href={'/'}>Logout</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : user?.id ? (
              <Button variant={'secondary'} asChild={true}>
                <Link href={'/dashboard'}>Dashboard</Link>
              </Button>
            ) : (
              <Button asChild={true} variant={'secondary'}>
                <Link href={'/login'}>Track exchange</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

import Link from 'next/link';
import { User } from '@supabase/supabase-js';
import Image from 'next/image';
import { CircleUserRound } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Props {
  user: User | null;
  accountLabel?: string;
}

export default function Header({ user, accountLabel }: Props) {
  return (
    <nav>
      <div className="mx-auto max-w-7xl relative px-[32px] py-[18px] flex items-center justify-between">
        <div className="flex flex-1 items-center justify-start">
          <Link className="flex items-center" href={'/'}>
            <Image
              className="block h-10 w-10"
              src="/whitelogo.svg"
              width={40}
              height={40}
              alt="Paynis Private Exchange"
            />
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end">
          <div className="flex space-x-4">
            {accountLabel ? (
              <Button variant={'secondary'} className={'gap-2'}>
                <CircleUserRound className={'h-4 w-4'} />
                {accountLabel}
              </Button>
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

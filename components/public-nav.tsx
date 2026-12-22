'use client';

import Link from 'next/link';
import { GraduationCap } from 'lucide-react';
import { useLandingAuth } from '@/contexts/LandingAuthContext';

export function PublicNav() {
  const { openLogin, openSignup } = useLandingAuth();
  return (
    <nav className="marigold-nav">
      <div className="mx-auto flex h-17 max-w-[1480px] items-center gap-4 px-4 sm:gap-7 sm:px-[4vw]">
        <Link href="/" className="mr-auto flex items-center gap-1.5 text-xl font-bold tracking-[-.06em] sm:text-2xl">
          <GraduationCap size={31} strokeWidth={1.45}/>Grad Drive
        </Link>
        <button className="cursor-pointer text-sm font-medium" onClick={openLogin}>Log in</button>
        <button className="cursor-pointer rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background" onClick={openSignup}>Sign up</button>
      </div>
    </nav>
  );
}

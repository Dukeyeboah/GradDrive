'use client';

import { UserDashboardShell } from '@/components/dashboard/user-dashboard-shell';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { LandingAuthProvider, useLandingAuth } from '@/contexts/LandingAuthContext';
import { PublicNav } from '@/components/public-nav';
import { publicCatalogue, WelcomeScreen } from '@/components/welcome-screen';

function PrivatePage() {
  const {openLogin} = useLandingAuth();
  return <div className="grid justify-items-center gap-5 py-20">
    <button className="gd-action" onClick={openLogin}>Log in to continue</button>
    <Link href="/dashboard">Browse Grad Drive</Link>
  </div>;
}

export function GradDriveAccessGate({children}: {children: React.ReactNode}) {
  const { user, loading } = useAuth();
  const path = usePathname();
  const home = path === '/dashboard' || path === '/dashboard/grad-drive';
  if (loading) return null;
  return <LandingAuthProvider>
    {user ? <UserDashboardShell>{children}</UserDashboardShell> : <>
      <PublicNav/>
      {home ? <WelcomeScreen/> : <>
        <Link className="mx-auto block max-w-7xl px-5 pt-5 text-sm" href="/dashboard">← Explore</Link>
        {publicCatalogue.has(path) ? children : <PrivatePage/>}
      </>}
    </>}
  </LandingAuthProvider>;
}

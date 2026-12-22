'use client';

import type React from 'react';
import { usePathname } from 'next/navigation';
import { AdminTabs } from '@/components/admin-sidebar';
import { AdminHeader } from '@/components/admin-header';
import { AdminRouteGuard } from '@/components/auth/admin-route-guard';

const authRoutes = ['/admin', '/admin/login', '/admin/signup'];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAuthRoute = authRoutes.includes(pathname);

  if (isAuthRoute) {
    return <>{children}</>;
  }

  return (
    <AdminRouteGuard>
      <div className='min-h-screen bg-[#f6f7fc] gd-admin'>

        <div className='flex min-h-screen flex-col mx-auto max-w-[1440px]'>
          <AdminHeader />
          <AdminTabs />
          <main className='flex-1 overflow-y-auto'>{children}</main>
        </div>
      </div>
    </AdminRouteGuard>
  );
}

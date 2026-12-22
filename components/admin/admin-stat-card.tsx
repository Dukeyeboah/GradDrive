'use client';

import type { LucideIcon } from 'lucide-react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AdminStatCard({
  label,
  value,
  descriptor,
  icon: Icon,
  iconBgClassName,
  onClick,
  loading,
}: {
  label: string;
  value: string;
  descriptor: string;
  icon: LucideIcon;
  iconBgClassName: string;
  onClick?: () => void;
  loading?: boolean;
}) {
  return (
    <button
      type='button'
      disabled={loading || !onClick}
      onClick={onClick}
      className={cn(
        'relative w-full rounded-2xl border border-border/80 bg-card p-5 text-left shadow-sm',
        'transition-all duration-300 ease-out',
        'hover:-translate-y-1 hover:shadow-md',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50',
        (loading || !onClick) && 'cursor-default hover:translate-y-0 hover:shadow-sm',
        onClick && !loading && 'cursor-pointer',
      )}
    >
      <div className="mb-4 flex items-center justify-between gap-2 text-sm font-medium">
        {label}{loading ? <Loader2 size={17} className="animate-spin"/> : <Icon size={19}/>}
      </div>
      <span className="text-3xl font-semibold tracking-tight tabular-nums">{value}</span>
      <span className="sr-only">{descriptor}</span>
    </button>
  );
}

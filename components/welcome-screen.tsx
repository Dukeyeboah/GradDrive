'use client';

import Intro from './grad-intro';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { useLandingAuth } from '@/contexts/LandingAuthContext';
import { useAuth } from '@/contexts/AuthContext';
import { HOUSE_OF_STOLE_SHOP_URL } from '@/lib/config/marketing-urls';

const resources = [
  ['ebooks', 'E-Books', 'Practical guides for life after school.'],
  ['posters', 'Artworks', 'Find a print to celebrate your graduation.'],
  ['discounts', 'Travel', 'Seven days of art and culture in Ghana. Meet artists, make a print and explore Accra and Cape Coast.'],
  ['cap-designs', 'Cap Designs', 'Make your graduation cap your own.'],
  ['photographers', 'Photography', 'Find a photographer for graduation, portraits, parties and other events.'],
  ['digital-resources', 'Digital Resources', 'Plan your budget, track applications and find funding.'],
] as const;

export const publicCatalogue = new Set([
  '/dashboard', '/dashboard/grad-drive', '/dashboard/scholarship',
  ...resources.map(([slug]) => '/dashboard/' + slug),
]);

const artwork = ['ebooks', 'artworks', 'travel', '3', '4', 'resources'] as const;

export function Illustration({index}: {index: number}) {
  return <div aria-hidden className="gd-illustration" style={{
    backgroundImage: `url('/images/marigold/${artwork[index]}.webp')`,
    backgroundSize: 'contain', backgroundPosition: 'center', backgroundRepeat: 'no-repeat',
  }}/>;
}

export function CategoryHeader({slug}: {slug: typeof resources[number][0]}) {
  const index = resources.findIndex(item => item[0] === slug);
  const [,title,description] = resources[index];
  return <header className="gd-heading" style={{backgroundColor:"#f7e7ce"}}>
    <div className="flex-1 p-5 sm:p-9">
      <h1 className="text-2xl font-semibold leading-none tracking-[-.055em] sm:text-5xl">{title}</h1>
      <p className="mt-3 max-w-md text-sm leading-snug sm:text-base">{description}</p>
    </div>
    <Illustration index={index}/>
  </header>;
}

export function WelcomeScreen() {
  const { openSignup } = useLandingAuth();
  const { user } = useAuth();
  return (
    <main className="marigold">
      <Intro />
      <div className="marigold-grid">
        {resources.map(([slug,title],i) => (
          <Link key={slug} href={`/dashboard/${slug}`} className="marigold-card">
            <Illustration index={i}/>
            <span>{title}<ArrowUpRight size={18}/></span>
          </Link>
        ))}
      </div>
      <a className="marigold-stoles"
         href={user ? HOUSE_OF_STOLE_SHOP_URL : '/signup'} onClick={e=>{
           if (!user) { e.preventDefault(); openSignup(); }
         }}>
        <span className="flex items-center gap-2">Shop Stoles <ArrowUpRight size={20}/></span>
        <Image src="/images/marigold/kente.webp" alt="" width={758} height={502} />
      </a>
    </main>
  );
}

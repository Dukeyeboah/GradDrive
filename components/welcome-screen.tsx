'use client';

import { useEffect, useRef } from 'react';
import Intro from './grad-intro';
import Link from 'next/link';
import { cards, Fabric } from './marigold/card-art';
import { ArrowUpRight } from 'lucide-react';

const resources = [
  ['ebooks', 'E-Books', 'Practical guides for life after school.'],
  ['posters', 'Artworks', 'Find a print to celebrate your graduation.'],
  ['discounts', 'Travel', 'Seven days of art and culture in Ghana.'],
  ['cap-designs', 'Cap Designs', 'Make your graduation cap your own.'],
  ['photographers', 'Photography', 'Graduation shoots, portraits and events.'],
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
  const [,title,description] = resources.find(item => item[0] === slug)!;
  return <header className="gd-heading">
    <div>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
    <div className="gd-vignette">{cards[slug]}</div>
  </header>;
}

export function WelcomeScreen() {
  const catalogue = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!catalogue.current || !('IntersectionObserver' in window)) return;
    const touch = window.matchMedia('(hover: none) and (prefers-reduced-motion: no-preference)');
    const items = catalogue.current.querySelectorAll('.marigold-card, .marigold-stoles');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        // Keep the finished pose until the card leaves the screen completely.
        if (!entry.isIntersecting) entry.target.removeAttribute('data-visible');
        else if (entry.intersectionRatio >= 0.55) entry.target.setAttribute('data-visible', '');
      }
    }, { threshold: [0, 0.55] });

    function reset() {
      observer.disconnect();
      items.forEach(item => item.removeAttribute('data-visible'));
    }
    function sync() {
      reset();
      if (touch.matches) items.forEach(item => observer.observe(item));
    }
    sync();
    touch.addEventListener('change', sync);
    return () => {
      touch.removeEventListener('change', sync);
      reset();
    };
  }, []);

  return (
    <main ref={catalogue} className="marigold">
      <Intro />
      <div className="marigold-grid">
        {resources.map(([slug,title],i) => (
          <Link key={slug} href={`/dashboard/${slug}`} className="marigold-card">
            {cards[slug] ?? <Illustration index={i}/>}
            <span>{title}<ArrowUpRight size={18}/></span>
          </Link>
        ))}
      </div>
      <a className="marigold-stoles" href="https://houseofstole.com/">
        <span className="flex items-center gap-2">Shop Stoles <ArrowUpRight size={20}/></span>
        <Fabric />
      </a>
    </main>
  );
}

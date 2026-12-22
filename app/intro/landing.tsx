import Motion from './motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HomePageClient } from '@/components/home-page-client';
import styles from './intro.module.css';

const highlights = [
  ['3', 'Celebrate', 'Design your cap, choose a Kente stole or book a graduation shoot.'],
  ['ebooks', 'Get ready', 'Plan your budget and track job applications with guides and templates.'],
  ['travel', 'Explore', 'Discover Ghana through a week of art, food and culture.'],
];

export default function Landing({ illustration = <Motion />, catalogueHref = '/dashboard' }: { illustration?: React.ReactNode; catalogueHref?: string }) {
  return (
    <HomePageClient>
      <main className={styles.page}>
        <section className={styles.hero} data-motion={illustration ? true : undefined}>
          <div>
            <h1><span>Your next chapter</span><br /><em>starts here.</em></h1>
            <p>Grad Drive brings together practical tools, creative ideas and travel experiences for life after graduation.</p>
            <Link href={catalogueHref}>Explore Grad Drive <ArrowRight size={20} /></Link>
          </div>
          {illustration ?? <Image priority alt="" src="/images/marigold/steps.webp" width={758} height={502} />}
        </section>
        <section aria-label="What you’ll find" className={styles.highlights}>
          {highlights.map(([art, title, text]) => (
            <article key={title}>
              <Image alt="" src={`/images/marigold/${art}.webp`} width={116} height={78} />
              <div><h2>{title}</h2><p>{text}</p></div>
            </article>
          ))}
        </section>
      </main>
    </HomePageClient>
  );
}

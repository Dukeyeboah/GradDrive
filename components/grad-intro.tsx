'use client';

import { useEffect, useState } from 'react';
import Door from './marigold/door';
import Image from 'next/image';

export default function Intro() {
  const [hero, setHero] = useState('door');
  useEffect(() => {
    const choice = new URLSearchParams(window.location.search).get('hero');
    if (choice && ['door', 'globe', 'steps', 'journey'].includes(choice)) setHero(choice);
  }, []);
  return (
    <header className="marigold-hero">
      {hero === 'door' ? <Door /> : <Image priority alt="" width={758} height={502} src={`/images/marigold/${hero}.webp`} />}
      <h1>You graduated.<br /><em>What’s next?</em></h1>
      <p>Practical tools, creative ideas and<br /> travel experiences for life after graduation.</p>
    </header>
  );
}

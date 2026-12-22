import Image from 'next/image';

export default function Intro() {
  return (
    <header className="marigold-hero">
      <Image priority alt="" width={642} height={470} src="/images/marigold/6.webp" />
      <h1>You graduated.<br /><em>What’s next?</em></h1>
      <p>Practical tools, creative ideas and<br /> travel experiences for life after graduation.</p>
    </header>
  );
}

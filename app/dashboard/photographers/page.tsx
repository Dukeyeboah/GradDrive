import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {CategoryHeader} from '@/components/welcome-screen';
import FotomaticPromo from '@/components/fotomatic-promo';
import {Portfolio} from '@/components/fotomatic-gallery';
import {directory} from '@/lib/server/fotomatic-directory';

export default async function Photography({searchParams}:{searchParams:Promise<{profile?:string}>}) {
  const {profile}=await searchParams;
  const people=await directory().catch(()=>null);
  const person=people?.find(p=>p.id===profile);
  return <main className="mx-auto w-full max-w-6xl space-y-7 px-4 py-5">
    {profile ? <Link className="gd-mini" href="/dashboard/photographers">← All photographers</Link> : <CategoryHeader slug="photographers"/>}
    {!people ? <p>We couldn’t load the directory. Try Fotomatic directly below.</p> :
      person ? <section className="grid items-start gap-7 md:grid-cols-[1.6fr_1fr]">
        <Portfolio key={person.id} name={person.name} photos={person.photos} detail/>
        <div className="space-y-4">
          <h1 className="text-4xl font-semibold tracking-tight">{person.name}</h1>
          <p>{person.location}</p>
          <p className="text-sm font-medium">{person.focus}</p>
          <p className="whitespace-pre-line text-slate-600">{person.bio}</p>
          {person.price && <p>From {person.price}</p>}
          <a className="gd-action inline-flex w-fit" href={person.href} target="_blank" rel="noopener noreferrer">Book on Fotomatic <ArrowUpRight size={18}/></a>
        </div>
      </section> : profile ? <p>This photographer is no longer listed.</p> :
      <section className="gd-gallery">{people.map((p,i)=>
        <Link className="group" key={p.id} href={'/dashboard/photographers?profile='+encodeURIComponent(p.id)} prefetch={false}>
          <Portfolio name={p.name} photos={p.photos} tone={i}/>
          <h2 className="mt-3 flex items-center justify-between text-lg font-semibold tracking-tight">{p.name}<ArrowUpRight size={18}/></h2>
          <p className="text-sm text-slate-600">{[p.location,p.price && 'From '+p.price].filter(Boolean).join(' · ')}</p>
        </Link>)}</section>}
    <FotomaticPromo/>
  </main>;
}

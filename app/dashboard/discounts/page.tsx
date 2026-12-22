'use client';

import { useState, useEffect, type FormEvent } from 'react';
import { CategoryHeader } from '@/components/welcome-screen';
import { useAuth } from '@/contexts/AuthContext';
import { useLandingAuth } from '@/contexts/LandingAuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const options = ['Gallery visits','Batik printing','Food','History','Meeting artists'];
const draftKey = 'grad-ghana-interest';
const empty = {name:'',email:'',timing:'',choices:[] as string[]};

export default function TravelPage() {
  const {user} = useAuth();
  const {openSignup} = useLandingAuth();
  const [draft,setDraft] = useState(empty);
  const [busy,setBusy] = useState(false);
  const [saved,setSaved] = useState(false);
  const [error,setError] = useState('');
  useEffect(()=>{
    const pending = sessionStorage.getItem(draftKey);
    sessionStorage.removeItem(draftKey);
    const previous = pending ? JSON.parse(pending) : empty;
    setDraft({...previous,name:previous.name || user?.displayName || '',email:previous.email || user?.email || ''});
  },[user?.uid]);

  async function submit(event:FormEvent) {
    event.preventDefault();
    if (!user) {
      sessionStorage.setItem(draftKey,JSON.stringify(draft));
      openSignup();
      return;
    }
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/travel-interest',{
        method:'POST',
        headers:{'Content-Type':'application/json',Authorization:'Bearer '+await user.getIdToken()},
        body:JSON.stringify({userId:user.uid,userName:draft.name.trim(),userEmail:draft.email.trim(),
          preferredTiming:draft.timing,interests:draft.choices.join(', ') || 'Seven-day Ghana art and culture trip'})
      });
      if (!response.ok) throw new Error();
      setSaved(true);
    } catch {
      setError('We couldn’t save your interest. Please try again later.');
    } finally {setBusy(false);}
  }

  return <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-5">
    <CategoryHeader slug="discounts"/>
    <div className="grid gap-6 md:grid-cols-2">
      <section className="p-3 sm:p-6">
        <h2 className="text-3xl font-semibold tracking-tight">A week in Ghana</h2>
        <p className="my-4 text-slate-600">We’re planning a trip for recent graduates. Tell us what you’d like to experience before we set the dates and price.</p>
        {[
          ['Days 1–3','Accra','Walk through Jamestown with a local guide and make a batik print in an artist’s studio.'],
          ['Days 4–5','Cape Coast','Visit a contemporary gallery in Accra before heading west for a guided visit to Cape Coast Castle.'],
          ['Days 6–7','Back in Accra','Turn your sketches and stories into a group zine and share a farewell meal.']
        ].map(([days,place,copy])=><article key={days} className="border-t py-4"><strong>{place}</strong><span className="ml-3 text-sm text-slate-500">{days}</span><p className="mt-1 text-sm leading-relaxed">{copy}</p></article>)}
      </section>
      <form className="space-y-5 rounded-3xl border bg-white p-6 text-sm" onSubmit={submit}>
        {saved ? <p role="status">You’re on the list. We’ll email you when dates and pricing are ready.</p> : <>
          <h2 className="text-2xl font-semibold tracking-tight">Interested in joining?</h2>
          <p>Get trip updates by email. No booking or payment required.</p>
          {(['name','email','timing'] as const).map((key,i)=><label key={key} className="block font-medium">
            {['Name','Email','When could you travel? (optional)'][i]}
            <Input className="mt-2" type={key==='email'?'email':'text'} required={i<2} maxLength={200} placeholder={i===2?'A month or school break':''} value={draft[key]} onChange={e=>setDraft({...draft,[key]:e.target.value})}/>
          </label>)}
          <fieldset><legend>What interests you? (optional)</legend>
            <div className="mt-2 flex flex-wrap gap-2">{options.map(choice=>{
              const active=draft.choices.includes(choice);
              return <button key={choice} type="button" aria-pressed={active} className="rounded-full border px-3 py-2 aria-pressed:bg-primary aria-pressed:text-white" onClick={()=>setDraft({...draft,choices:active?draft.choices.filter(c=>c!==choice):[...draft.choices,choice]})}>{choice}</button>;
            })}</div>
          </fieldset>
          {error && <p role="alert">{error}</p>}
          <Button className="w-full rounded-full" disabled={busy}>{busy?'Saving…':user?'Keep me updated':'Sign in to register interest'}</Button>
        </>}
      </form>
    </div>
  </div>;
}

'use client';

import { useEffect, useState } from 'react';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

type Interest = { id:string;userName:string;userEmail:string;preferredTiming?:string;interests:string };

export default function TravelInterest() {
  const [rows,setRows] = useState<Interest[]>([]);
  const [status,setStatus] = useState('Loading responses…');
  useEffect(()=>onSnapshot(query(collection(db,'travelInterests'),orderBy('timestamp','desc')),snapshot=>{
    setRows(snapshot.docs.map(doc=>({...doc.data(),id:doc.id} as Interest)));
    setStatus(snapshot.empty?'No responses yet.':'');
  },()=>setStatus('Could not load responses. Please check your access.')),[]);
  return <div className="space-y-5 p-5 sm:p-8">
    <h1 className="text-4xl font-semibold tracking-tight">Ghana travel interest</h1>
    {status || <p>{rows.length} submissions</p>}
    {rows.map(row=><article className="grid gap-3 rounded-2xl border bg-white p-5 wrap-anywhere md:grid-cols-3" key={row.id}>
      <div><strong>{row.userName}</strong><p>{row.userEmail}</p></div>
      <p>{row.preferredTiming || 'Timing open'}</p><p>{row.interests}</p>
    </article>)}
  </div>;
}

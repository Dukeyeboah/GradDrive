'use client';

import {useState, useRef} from 'react';
import {ChevronLeft,ChevronRight} from 'lucide-react';

export function Portfolio({photos,name,detail=false,tone=0}:{photos:string[];name:string;detail?:boolean;tone?:number}) {
  const [index,setIndex]=useState(0);
  const [failed,setFailed]=useState<string[]>([]);
  const start=useRef<number | null>(null);
  const images=photos.filter(src=>!failed.includes(src));
  const current=index%Math.max(images.length,1);
  const step=(by:number)=>setIndex((current+by+images.length)%images.length);
  return <div className={detail?'relative h-[min(60dvh,640px)] overflow-hidden rounded-2xl bg-slate-100':'gd-cover'}
    onTouchStart={e=>{start.current=e.touches[0].clientX}}
    onTouchEnd={e=>{
      if(!detail || start.current===null || images.length<2)return;
      const delta=e.changedTouches[0].clientX-start.current;
      if(Math.abs(delta)>50) step(delta<0?1:-1);
    }}>
    {images.length ? <img src={images[current]} alt={name+' · '+(current+1)}
      referrerPolicy="no-referrer" className={detail?'size-full object-contain':'size-full object-cover motion-safe:transition-transform motion-safe:group-hover:scale-[1.025]'}
      onError={()=>{
        const bad=images[current];
        // Skip the other URLs from an unavailable bucket on directory cards.
        setFailed(old=>[...old,...images.filter(src=>src===bad || (!detail && src.split('/o/')[0]===bad.split('/o/')[0]))]);
      }}/> :
      <div className="grid size-full place-content-center text-center" style={{background:['#e0e3cc','#f3d8ae','#f4d3b9','#d7e1d9'][tone%4]}}>
        <span className="text-6xl font-semibold tracking-tighter">{name.split(/\s+/).slice(0,2).map(n=>n[0]).join('')}</span>
        {detail && <p className="mt-4 text-sm">{photos.length?'Photos temporarily unavailable':'No photos yet'}</p>}
      </div>}
    {detail && images.length>1 && <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-4">
      <button aria-label="Previous photo" className="rounded-full bg-white p-3" onClick={()=>step(-1)}><ChevronLeft/></button>
      <span className="rounded-full bg-black/70 px-3 py-1 text-sm text-white">{current+1} / {images.length}</span>
      <button aria-label="Next photo" className="rounded-full bg-white p-3" onClick={()=>step(1)}><ChevronRight/></button>
    </div>}
  </div>;
}

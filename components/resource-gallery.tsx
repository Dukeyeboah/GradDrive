'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, BookOpen, GraduationCap, Images, Maximize2 } from 'lucide-react';
import { CategoryHeader } from '@/components/welcome-screen';
import { useCatalogueActions } from '@/hooks/use-catalogue-actions';
import { getEbooks, getCapDesigns, getPosters } from '@/lib/firebase/firestore';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';

type Section = 'ebooks' | 'cap-designs' | 'posters';
type Resource = {
  id?: string; title: string; description: string; author?: string;
  image?: string; original?: string; file?: string; shop?: string;
};

async function load(section: Section): Promise<Resource[]> {
  if (section === 'ebooks') return (await getEbooks()).map(book => ({
    id: book.id, title: book.title, description: book.description, author: book.author,
    image: book.thumbnailUrl, file: book.available ? book.fileUrl : undefined,
  }));
  const designs = section === 'posters'
    ? (await getPosters()).filter(item => item.category !== 'Cap Designs')
    : await getCapDesigns();
  return designs.map(item => ({
    id: item.id, title: item.name, description: item.description,
    image: item.lowResImageUrl || item.imageUrl, original: item.imageUrl,
    file: item.imageUrl, shop: item.shopifyLink,
  }));
}

function Artwork({item, section, full=false}: {item: Resource; section: Section; full?: boolean}) {
  const Placeholder = section === 'ebooks' ? BookOpen : section === 'posters' ? Images : GraduationCap;
  const [src,setSrc] = useState(full ? item.original || item.image : item.image);
  if (!src) return <span className="gd-placeholder"><Placeholder size={36} strokeWidth={1.2}/>Preview unavailable</span>;
  return <img alt={item.title} src={src} loading="lazy"
    className={full ? 'size-full object-contain' : 'size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]'}
    onError={()=>setSrc(src===item.image ? (item.original!==src ? item.original : undefined) : undefined)}/>;
}

export function ResourceGallery({section}:{section:Section}) {
  const [items,setItems] = useState<Resource[]>();
  const [selected,select] = useState<Resource>();
  const {download,shop} = useCatalogueActions();
  useEffect(()=>{
    let active=true;
    load(section).then(data=>{if(active) setItems(data)}).catch(()=>{if(active) setItems([])});
    return ()=>{active=false};
  },[section]);

  function actions(item:Resource) {
    return <div className="gd-options flex flex-wrap items-center gap-2">
      <button className="gd-mini" disabled={!item.file} aria-label={'Download '+item.title}
        onClick={()=>{select(undefined); if(item.file) void download(item.file,item.title.replace(/[^a-z0-9]/gi,'_')+(section==='ebooks'?'.pdf':'.png'))}}>
        <Download size={16}/>{item.file?'Download':'Unavailable'}
      </button>
      {item.shop && <button className="gd-mini" onClick={()=>{select(undefined);shop(item.shop)}}>Shop <ArrowUpRight size={16}/></button>}
    </div>;
  }
  return <main className="gd-collection">
    <CategoryHeader slug={section}/>
    {!items ? <p role="status">Loading…</p> : !items.length ? <p>Nothing available right now.</p> :
      <div className="gd-gallery" data-section={section}>{items.map(item=><article key={item.id || item.title} className="min-w-0 space-y-3">
        <button className="group gd-cover" onClick={()=>select(item)} aria-label={'Preview '+item.title}>
          <Artwork section={section} item={item}/>
          <span className="absolute right-3 top-3 rounded-full bg-white/90 p-2"><Maximize2 size={16}/></span>
        </button>
        <div><h2 className="text-lg font-semibold tracking-tight">{item.title}</h2>
        {item.author && <p className="text-sm text-slate-500">{item.author}</p>}</div>
        {actions(item)}
      </article>)}</div>}
    <Dialog open={!!selected} onOpenChange={open=>{if(!open)select(undefined)}}>
      {selected && <DialogContent className="gd-preview max-h-[92dvh] overflow-auto sm:max-w-xl">
        <DialogTitle>{selected.title}</DialogTitle>
        <div className="h-[52dvh]"><Artwork section={section} item={selected} full/></div>
        <DialogDescription>{selected.description || selected.author || selected.title}</DialogDescription>
        {actions(selected)}
      </DialogContent>}
    </Dialog>
  </main>;
}

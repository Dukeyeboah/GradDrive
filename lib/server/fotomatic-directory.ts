import 'server-only';
import { FOTOMATIC_APP_URL } from '@/lib/config/fotomatic';

type Value = {
  stringValue?: string; booleanValue?: boolean; integerValue?: string;
  doubleValue?: number; arrayValue?: {values?: Value[]};
};
type Listing = {name:string; fields:Record<string,Value>};
const fields = ['name','listed','status','profileSlug','city','location','country','bio','photographyFocus',
  'startingPrice','startingHourlyRate','photoUrl','bannerImageUrl','galleryImageUrls'];

function project({name,fields:f}:Listing) {
  if (!f.listed?.booleanValue || f.status?.stringValue !== 'approved') return null;
  const text = (key:string)=>f[key]?.stringValue?.trim() || '';
  const id = name.split('/').pop();
  if (!id || !text('name')) return null;
  const slug = text('profileSlug').toLowerCase();
  const rate = f.startingPrice || f.startingHourlyRate;
  const price = Number(rate?.integerValue ?? rate?.doubleValue);
  const gallery = f.galleryImageUrls?.arrayValue?.values?.map(v=>v.stringValue || '') || [];
  const photos = [...new Set([...gallery,text('bannerImageUrl'),text('photoUrl')])]
    .filter(url=>url.startsWith('https://')).slice(0,22);
  return {
    id, name:text('name'), bio:text('bio'), focus:text('photographyFocus'),
    location:[text('city'),text('country')].filter(Boolean).join(', ') || text('location'),
    price:price>0 ? '$'+price.toLocaleString('en-US') : '', photos,
    href:FOTOMATIC_APP_URL+(slug ? '/photographer/'+encodeURIComponent(slug) : '/photographers/id/'+encodeURIComponent(id)),
  };
}

export async function directory() {
  const url = 'https://firestore.googleapis.com/v1/projects/fotomatic-40799/databases/(default)/documents:runQuery';
  const response = await fetch(url,{
    method:'POST', headers:{'Content-Type':'application/json'},
    signal:AbortSignal.timeout(8000), cache:'no-store',
    body:JSON.stringify({structuredQuery:{
      from:[{collectionId:'photographers'}],
      select:{fields:fields.map(fieldPath=>({fieldPath}))},
      where:{compositeFilter:{op:'AND',filters:[
        {fieldFilter:{field:{fieldPath:'listed'},op:'EQUAL',value:{booleanValue:true}}},
        {fieldFilter:{field:{fieldPath:'status'},op:'EQUAL',value:{stringValue:'approved'}}},
      ]}},
      limit:100,
    }}),
  });
  if (!response.ok) throw new Error('Directory unavailable');
  const rows: {document?:Listing}[] = await response.json();
  return rows.map(row=>row.document ? project(row.document) : null).filter(p=>p!==null);
}

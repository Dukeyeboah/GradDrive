'use client';

import Link from 'next/link';
import { ArrowUpRight, Download, BriefcaseBusiness, Wallet, GraduationCap } from 'lucide-react';
import { CategoryHeader } from '@/components/welcome-screen';
import { useCatalogueActions } from '@/hooks/use-catalogue-actions';

export default function Resources() {
  const {download} = useCatalogueActions();
  return <div className="gd-collection">
    <CategoryHeader slug="digital-resources"/>
    {['Job application tracker','Monthly budget planner'].map((name,index) =>
      <button key={name} className="gd-tool w-full cursor-pointer justify-between rounded-2xl"
        onClick={()=>download(index ? 'template:budget' : 'template:applications', name+'.csv')}>
        {index ? <Wallet/> : <BriefcaseBusiness/>}<span>{name} <small>CSV</small></span><Download size={19}/>
      </button>
    )}
    <Link href="/dashboard/scholarship" className="gd-tool justify-between rounded-2xl"><GraduationCap/><span>Scholarships</span><ArrowUpRight size={19}/></Link>
  </div>;
}

import './effects.css';

const folder = '/images/marigold/';
function Art({ file, children }: { file: string; children: React.ReactNode }) {
  return <div className={`study study-${file}`} aria-hidden>
    <svg viewBox="0 0 300 199">
      <image className="base" href={folder + file + '.webp'} width="300" height="199" />
      {children}
    </svg>
  </div>;
}

export function Fabric() {
  // Narrow overlapping strips carry the same wave from selvage to selvage.
  return <svg aria-hidden className="fabric" viewBox="0 0 300 199">
    <defs><image id="cloth" href={folder+'kente.webp'} width="300" height="199" /></defs>
    {Array.from({ length: 60 }, (_, i) =>
      <svg key={i} x={5*i} width="5.6" height="199" viewBox={`${5*i} 0 5.6 199`} overflow="hidden">
        <use href="#cloth" style={{animationDelay:`${i * 12}ms`}} />
      </svg>
    )}
  </svg>;
}

export const cards: Record<string, React.ReactNode> = {
  photographers: <Art file="4">
    <defs><clipPath id="iris"><circle cx="149" cy="133" r="38" /></clipPath></defs>
    <g clipPath="url(#iris)">
      {Array.from({length:8},(_,i)=><g key={i} transform={`rotate(${i*45} 149 133)`}>
        <path className="blade" d="M100 79H186L149 135 100 108Z" stroke="#70685a" fill="#252522" />
      </g>)}
    </g>
    <path className="flash" d="M152 2L157 43 193 53 157 59 150 95 145 59 107 53 145 46Z" fill="white"/>
    <circle className="glint" cx="135" cy="118" r="6" fill="#fff9dc"/>
  </Art>,
  'digital-resources': <Art file="resources">
    <rect x="37" y="36" width="146" height="68" fill="#fbe8c8"/>
    <path className="download" fill="#196561" d="M101 50H122V80H136L111 105 86 80H101Z"/>
    <g className="file"><path fill="#fff1d3" stroke="#b28034" d="M213 19H243L255 31V70H213Z"/><path d="M243 19V31H255M220 40H246M220 48H240" fill="none" stroke="#b28034" strokeWidth="2"/></g>
    <image href={folder+'resources.webp'} width="300" height="199" clipPath="inset(29% 0 0 68%)" />
    <path className="check" d="M93 77L106 90 132 61" stroke="#22655c" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </Art>,
  'cap-designs': <div className="study cap-study" aria-hidden>
    <svg viewBox="0 0 300 199">
      <image href={folder+'3.webp'} width="300" height="199" clipPath="polygon(0 0,100% 0,100% 47%,50% 17%,0 47%)"/>
    </svg>
    <div className="cap-turn">
      <i className="cap-face" />
      <i className="cap-face daisies" />
    </div>
  </div>,
  discounts: <Art file="travel">
    <image className="plane" href={folder+'travel.webp'} width="300" height="199" clipPath="inset(0 0 80% 64%)"/>
    <image className="packing" href={folder+'packed.webp'} width="300" height="199"/>
    <image className="lid" href={folder+'travel.webp'} width="300" height="199" clipPath="inset(20% 0 0 0)"/>
  </Art>,
  posters: <Art file="artworks">
    <g className="framed">
      <path d="M78 47L150 12 222 47" stroke="#653f20" strokeWidth="2" fill="none"/>
      <rect x="68" y="40" width="164" height="148" fill="#854522" rx="3"/>
      <rect x="74" y="46" width="152" height="136" fill="#fff2d5" stroke="#e8b54e" strokeWidth="3"/>
      <image href={folder+'artworks.webp'} width="300" height="199" transform="translate(1 23) scale(1.23 1.28)" clipPath="inset(14% 45% 40% 26%)"/>
    </g>
  </Art>,
  ebooks: <Art file="ebooks">
    <g className="reader">
      <rect x="49" y="17" width="202" height="169" rx="12" fill="#39342e"/>
      <rect x="58" y="26" width="184" height="143" rx="5" fill="#29645e"/>
      <rect x="139" y="175" width="22" height="5" rx="2" fill="#bbaa92"/>
      <g className="spread">
        <path d="M69 64Q112 50 150 72Q187 50 231 64V148Q189 140 150 154Q108 140 69 148Z" fill="#c58431" stroke="#713f23" strokeWidth="4"/>
        {[false,true].map(right => <g key={String(right)} transform={right ? 'translate(300) scale(-1 1)' : undefined}>
          {[10,5,0].map(offset => <path key={offset} transform={`translate(0 ${offset})`}
            d="M74 52Q113 41 150 62V141Q116 122 74 134Z" fill="#fff4da" stroke="#c79b60" strokeWidth="2"/>)}
          {[0,1,2,3,4,5].map(n => <path key={n} transform={`translate(0 ${n*10})`}
            d="M85 65Q112 60 139 72" fill="none" stroke={n ? '#9c7955' : '#d88b22'} strokeWidth={n ? 2.6 : 5}/>)}
        </g>)}
        <path d="M185 49V93L193 85 201 91V48Z" fill="#be502f"/>
        <path className="turn-page" d="M150 62Q185 39 223 46V126Q183 121 150 141Z" fill="#f7e4bd" stroke="#d6a86b"/>
      </g>
    </g>
  </Art>,
};

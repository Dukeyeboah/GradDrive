import Image from 'next/image';

const original = '/images/marigold/door.webp';

// The untouched WebP stays underneath. Only the moving parts need masks.
export default function Door() {
  return <>
    <Image src={original} priority alt="" width={758} height={502} />
    <svg className="threshold" viewBox="0 0 758 502" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <image id="door-art" href={original} width="758" height="502" />
        <clipPath id="opening">
          <path d="M251 132 Q284 43 380 41 Q475 41 512 132 V440 L585 480 H179 L251 440Z"/>
        </clipPath>
        <clipPath id="sky">
          <path d="M240 15H525V193Q467 187 385 228Q304 186 240 194Z"/>
        </clipPath>
        <clipPath id="hat">
          <path d="M271 404L380 360 487 403V410L458 420 461 441 473 479 441 482 443 459 381 480 314 461V427L271 411Z"/>
        </clipPath>
        <clipPath id="door-panel">
          <path d="M179 74 Q248 94 252 155 V439 L179 480Z"/>
        </clipPath>
        <linearGradient id="sky-light" x2="0" y2="1">
          <stop stopColor="#fff3d9"/><stop offset="1" stopColor="#ffdf9a"/>
        </linearGradient>
      </defs>
      <defs>
        <clipPath id="frame"><path d="M230 109 Q280 -6 380 5 Q494 -2 536 108 L511 151 V440 H251 V151Z"/></clipPath>
        <clipPath id="sun-only"><path d="M266 145Q382 -18 504 145L499 174 445 174 445 203 385 228 322 205 319 177 270 170Z"/></clipPath>
        <clipPath id="outside"><path d="M162 64Q246 90 253 159V440L178 482H162Z"/></clipPath>
        <g id="shut">
          <rect x="250" y="37" width="132" height="404" fill="#eaa733" stroke="#a86414" strokeWidth="3"/>
          <path fill="#bb6d19" stroke="#ffd379" strokeWidth="4" d="M265 244V130Q290 75 365 60V244ZM265 286H365V416H265Z"/>
          <circle cx="359" cy="265" r="10" fill="#ffda7e" stroke="#ad6517" strokeWidth="2"/>
        </g>
      </defs>
      <use href="#door-art" clipPath="url(#frame)"/>
      <g clipPath="url(#opening)">
        <g clipPath="url(#sky)">
          <rect width="758" height="240" fill="url(#sky-light)"/>
          <g className="sunrise"><use href="#door-art" clipPath="url(#sun-only)"/></g>
        </g>
        <g className="road-cover">
          <path fill="#26615b" d="M249 235Q310 237 383 228L424 214 490 244 515 239V405H249Z"/>
        </g>
        <path d="M252 388Q304 337 360 365L382 353 512 401V440H252Z" fill="#f8e7c7"/>
        <path d="M250 439H514V481H250Z" fill="#eed7ae"/>
        <use className="shut" href="#shut"/>
        <g transform="translate(763 0) scale(-1 1)"><use className="shut" href="#shut"/></g>
      </g>
      <g className="swing-left"><use href="#door-art" clipPath="url(#outside)"/></g>
      <g transform="translate(763 0) scale(-1 1)">
        <g className="swing-left"><use href="#door-art" clipPath="url(#outside)"/></g>
      </g>
      <g className="falling-hat"><use href="#door-art" clipPath="url(#hat)"/></g>
    </svg>
  </>;
}

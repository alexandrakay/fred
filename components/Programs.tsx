'use client';
import Link from 'next/link';
import { useState } from 'react';
import Photo from './Photo';
import { programs } from '@/lib/content';

// On wide screens one large photo follows the list; on phones every program carries its own photo
export default function Programs() {
  const [on, setOn] = useState(0);
  return (
    <div className="programs">
      <ul>
        {programs.map((p, i) => (
          <li key={p.id} data-on={i === on}>
            <Link href={'/contact?type=' + encodeURIComponent(p.type)} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}>
              <Photo name={p.photo} position={p.position} sizes="(max-width:900px) 92vw, 1px" />
              <h3>{p.name}</h3>
              <p>{p.who}</p>
            </Link>
          </li>
        ))}
      </ul>
      <div className="stage" aria-hidden="true">
        {programs.map((p, i) => <div key={p.id} data-on={i === on}><Photo name={p.photo} position={p.position} sizes="(max-width:900px) 1px, 46vw" /></div>)}
      </div>
    </div>
  );
}

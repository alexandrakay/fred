'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Photo from './Photo';
import { programs } from '@/lib/content';

// The list lights up one program at a time, as it is scrolled past or pointed at, and the photo beside it follows
export default function CoachingList() {
  const [on, setOn] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const items = [...(list.current?.children ?? [])];
    const io = new IntersectionObserver(entries => {
      const now = entries.find(e => e.isIntersecting);
      if (now) setOn(items.indexOf(now.target));
    }, { rootMargin: '-50% 0px -50% 0px' });
    items.forEach(i => io.observe(i));
    return () => io.disconnect();
  }, []);
  return (
    <div className="coaching">
      <ul ref={list}>
        {programs.map((p, i) => (
          <li key={p.id} data-on={i === on} onMouseEnter={() => setOn(i)}>
            <Link href={'/contact?type=' + encodeURIComponent(p.type)} onFocus={() => setOn(i)}>
              <h3>{p.name}</h3>
              <p>{p.who}</p>
              <Photo name={p.photo} position={p.position} sizes="(min-width:901px) 1px, 100vw" />
            </Link>
          </li>
        ))}
      </ul>
      <div className="coaching-photo" aria-hidden="true">
        {programs.map((p, i) => <div key={p.id} data-on={i === on}><Photo name={p.photo} position={p.position} sizes="(max-width:900px) 1px, 48vw" /></div>)}
      </div>
    </div>
  );
}

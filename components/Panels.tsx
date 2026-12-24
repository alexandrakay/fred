'use client';
import Link from 'next/link';
import { useState } from 'react';
import Photo from './Photo';
import { programs } from '@/lib/content';

// Five photos side by side; the one being pointed at (or tabbed to) opens and shows its details
export default function Panels() {
  const [open, setOpen] = useState(0);
  return (
    <div className="panels">
      {programs.map((p, i) => (
        <Link key={p.id} href={'/contact?type=' + encodeURIComponent(p.type)} className="panel" data-open={i === open} onMouseEnter={() => setOpen(i)} onFocus={() => setOpen(i)}>
          <Photo name={p.photo} position={p.position} sizes="(max-width:900px) 100vw, 45vw" />
          <span className="panel-copy"><strong>{p.name}</strong><span>{p.who}</span></span>
        </Link>
      ))}
    </div>
  );
}

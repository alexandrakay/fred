'use client';
import Image from 'next/image';
import { useState } from 'react';
import ArrowLink from './ArrowLink';
import { cutouts } from '@/lib/photos';
import { testimonials } from '@/lib/content';

const picks = ['Alexandra M.', 'Thomas M.', 'DuBois J.', 'Mark S.', 'Chris C.'].map(n => testimonials.find(t => t.name === n)!);

// One testimonial at a time. All of them share one grid cell, so the section keeps its height
export default function Spotlight() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI(n => (n + d + picks.length) % picks.length);
  return (
    <section className="spotlight night">
      <div className="wrap spotlight-grid">
        <div className="spotlight-copy">
          <h2 className="h2">What students say</h2>
          <div className="stack" aria-live="polite">
            {picks.map((t, n) => <figure key={t.name} data-on={n === i} aria-hidden={n !== i}><blockquote>{t.text}</blockquote><figcaption>{t.name}</figcaption></figure>)}
          </div>
          <div className="spotlight-nav">
            <button type="button" className="ring" aria-label="Previous testimonial" onClick={() => go(-1)}><svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M17 7H1m6-6L1 7l6 6" /></svg></button>
            <button type="button" className="ring" aria-label="Next testimonial" onClick={() => go(1)}><svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M1 7h16m-6-6 6 6-6 6" /></svg></button>
            <ArrowLink href="/testimonials">All testimonials</ArrowLink>
          </div>
        </div>
        <div className="spotlight-figure"><span className="mark" aria-hidden="true">”</span><Image {...cutouts.swing} alt={cutouts.swing.alt} sizes="(max-width:900px) 100vw, 50vw" /></div>
      </div>
    </section>
  );
}

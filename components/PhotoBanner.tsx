'use client';
import { useState } from 'react';
import Photo from './Photo';
import type { PhotoName } from '@/lib/photos';

const slides: { name: PhotoName; position?: string }[] = [
  { name: 'swing1', position: '50% 0' },
  { name: 'juniorGroup', position: '50% 58%' },
  { name: 'swing2', position: '50% 0' },
  { name: 'juniorExtension', position: '50% 62%' },
  { name: 'swing3', position: '50% 0' },
  { name: 'armDrill', position: '40% 40%' },
  { name: 'filmingSwing', position: '55% 45%' },
];

export default function PhotoBanner() {
  const [paused, setPaused] = useState(false);
  const row = slides.map(s => <Photo key={s.name} {...s} sizes="(max-width:900px) 250px, 27vw" />);
  return (
    <section className="banner" data-paused={paused} aria-label="Photos from lessons">
      <div className="banner-track"><div>{row}</div><div aria-hidden="true">{row}</div></div>
      <button type="button" className="banner-btn" aria-label={paused ? 'Play the moving photos' : 'Pause the moving photos'} onClick={() => setPaused(p => !p)}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">{paused ? <path d="M3 1l10 6-10 6z" /> : <path d="M2 1h3.5v12H2zM8.5 1H12v12H8.5z" />}</svg>
      </button>
    </section>
  );
}

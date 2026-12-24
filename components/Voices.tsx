'use client';
import { useState } from 'react';
import ArrowLink from './ArrowLink';
import Reveal from './Reveal';
import { testimonials } from '@/lib/content';

const picks = ['Alexandra M.', 'Thomas M.', 'Mark S.', 'DuBois J.'].map(n => testimonials.find(t => t.name === n)!);

// One large quote at a time over a dark burgundy glow, with the students' names underneath to switch between them.
// All quotes share one grid cell, so the section keeps its height
export default function Voices() {
  const [on, setOn] = useState(0);
  return (
    <section className="voices" aria-labelledby="voices-title">
      <Reveal className="wrap">
        <h2 id="voices-title" className="kicker">What students say</h2>
        <div className="voices-stage" aria-live="polite">
          {picks.map((t, i) => (
            <blockquote key={t.name} data-on={i === on} aria-hidden={i !== on} data-long={t.text.length > 200}>“{t.text}”</blockquote>
          ))}
        </div>
        <div className="voices-names">
          {picks.map((t, i) => <button key={t.name} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>{t.name}</button>)}
        </div>
        <ArrowLink href="/testimonials">All testimonials</ArrowLink>
      </Reveal>
    </section>
  );
}

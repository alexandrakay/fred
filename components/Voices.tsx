'use client';
import { useRef, useState } from 'react';
import ArrowLink from './ArrowLink';
import Quote from './Quote';
import Reveal from './Reveal';
import { testimonials } from '@/lib/content';

const picks = ['Alexandra M.', 'Thomas M.', 'Mark S.', 'DuBois J.'].map(n => testimonials.find(t => t.name === n)!);

const n = picks.length;

// A row of testimonials to swipe, drag or step through. The one in front turns garnet.
// The cards are laid out twice: once the second set is in front, the row quietly jumps back, so it never runs out
export default function Voices() {
  const track = useRef<HTMLUListElement>(null);
  const grab = useRef<{ x: number; left: number } | null>(null);
  const rest = useRef(0);
  const [on, setOn] = useState(0);
  const step = () => { const [a, b] = track.current!.children as unknown as HTMLElement[]; return b.offsetLeft - a.offsetLeft; };
  const jump = (left: number) => track.current!.scrollTo({ left, behavior: 'instant' });
  const go = (card: number) => {
    const t = track.current!;
    // Snapping is off while the row is moved by a button or the mouse, and back on once it rests
    t.style.scrollSnapType = 'none';
    if (card < 0) { jump(t.scrollLeft + n * step()); card += n; }
    t.scrollTo({ left: card * step(), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth' });
    settle();
  };
  const settle = () => {
    clearTimeout(rest.current);
    rest.current = window.setTimeout(() => {
      const t = track.current;
      if (!t || grab.current) return;
      if (t.scrollLeft >= n * step() - 2) jump(t.scrollLeft - n * step());
      t.style.scrollSnapType = '';
    }, 160);
  };
  const now = () => Math.round(track.current!.scrollLeft / step());
  const release = () => {
    if (!grab.current) return;
    const from = Math.round(grab.current.left / step());
    const moved = track.current!.scrollLeft - grab.current.left;
    grab.current = null;
    // A short pull is enough to reach the next card
    go(Math.abs(moved) > 40 ? from + Math.sign(moved) * Math.max(1, Math.round(Math.abs(moved) / step())) : from);
  };
  return (
    <section className="voices" aria-labelledby="voices-title">
      <Reveal className="wrap voices-head">
        <h2 id="voices-title" className="h2">What students say</h2>
        <div>
          <button type="button" className="ring" aria-label="Previous testimonial" onClick={() => go(now() - 1)}><svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M17 7H1m6-6L1 7l6 6" /></svg></button>
          <button type="button" className="ring" aria-label="Next testimonial" onClick={() => go(now() + 1)}><svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M1 7h16m-6-6 6 6-6 6" /></svg></button>
        </div>
      </Reveal>
      <Reveal delay={120}>
        <ul
          ref={track} className="voices-track" tabIndex={0} aria-label="Testimonials"
          onScroll={() => { setOn(now() % n); settle(); }}
          onPointerDown={e => { if (e.pointerType === 'mouse' && e.button === 0) { grab.current = { x: e.clientX, left: e.currentTarget.scrollLeft }; e.currentTarget.style.scrollSnapType = 'none'; e.currentTarget.setPointerCapture(e.pointerId); } }}
          onPointerMove={e => { if (grab.current) e.currentTarget.scrollTo({ left: grab.current.left + grab.current.x - e.clientX, behavior: 'instant' }); }}
          onPointerUp={release} onPointerCancel={release}
        >
          {[...picks, ...picks].map((t, i) => <li key={i} data-on={i % n === on} aria-hidden={i >= n}><Quote {...t} /></li>)}
        </ul>
      </Reveal>
      <div className="wrap"><ArrowLink href="/testimonials">All testimonials</ArrowLink></div>
    </section>
  );
}

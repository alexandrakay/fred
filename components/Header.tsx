'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { nav, futurePages, SHOW_FUTURE_PAGES } from '@/lib/content';

function FutureLinks({ path }: { path: string }) {
  return futurePages.map(g => (
    <div key={g.heading} className="future-group">
      <h2>{g.heading}</h2>
      {g.links.map(l => <Link key={l.href} href={l.href} aria-current={path === l.href ? 'page' : undefined}>{l.label}<small>{l.note}</small></Link>)}
    </div>
  ));
}

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [future, setFuture] = useState(false);
  const [top, setTop] = useState(true);
  const menu = useRef<HTMLDivElement>(null);
  const onFuture = futurePages.some(g => g.links.some(l => l.href === path));

  // The header is see-through while it sits on a page's opening photo
  useEffect(() => {
    const onScroll = () => setTop(window.scrollY < 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { setOpen(false); setFuture(false); }, [path]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); setFuture(false); } };
    const onDown = (e: PointerEvent) => { if (!menu.current?.contains(e.target as Node)) setFuture(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointerdown', onDown); };
  }, [open]);

  return (
    <>
      <header className="header" data-top={top}>
        <Link href="/" className="logo"><span className="script">Frederique</span><small>BRUELL GOLF</small></Link>
        <nav className="nav" aria-label="Main">
          {nav.map(n => <Link key={n.href} href={n.href} className={path === n.href ? 'active' : ''}>{n.label}</Link>)}
          {SHOW_FUTURE_PAGES && (
            <div className="future" ref={menu}>
              <button type="button" className={onFuture ? 'active' : ''} aria-expanded={future} aria-controls="future-menu" onClick={() => setFuture(f => !f)}>Future pages <span aria-hidden="true">▾</span></button>
              <div id="future-menu" className="future-menu" hidden={!future}><FutureLinks path={path} /></div>
            </div>
          )}
        </nav>
        <div className="header-end">
          <Link href="/contact" className="book-link">Book a Lesson</Link>
          <button className="menu-btn" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(o => !o)}>
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <span className="bars" aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </header>
      <div id="mobile-menu" className="mobile-menu" data-open={open} inert={!open}>
        <nav aria-label="Mobile">
          {nav.map((n, i) => (
            <Link key={n.href} href={n.href} style={{ transitionDelay: open ? 80 + i * 45 + 'ms' : '0ms' }} className={path === n.href ? 'active' : ''}>{n.label}</Link>
          ))}
        </nav>
        {SHOW_FUTURE_PAGES && <div className="mobile-future"><p>Future pages</p><FutureLinks path={path} /></div>}
      </div>
    </>
  );
}

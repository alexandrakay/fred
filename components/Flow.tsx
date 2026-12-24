'use client';
import { useEffect, useRef } from 'react';

// The page background fades between dark and light as you scroll: whichever [data-tone] section
// crosses the middle of the screen sets the tone for the whole page
export default function Flow({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(entries => {
      const now = entries.find(e => e.isIntersecting);
      if (now) el.dataset.now = (now.target as HTMLElement).dataset.tone;
    }, { rootMargin: '-55% 0px -45% 0px' });
    el.querySelectorAll('[data-tone]').forEach(s => io.observe(s));
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className="flow">{children}</div>;
}

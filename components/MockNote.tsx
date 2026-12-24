'use client';
import { usePathname } from 'next/navigation';
import { futurePages } from '@/lib/content';

const later = [...futurePages[1].links.map(l => l.href), '/insights'];

export default function MockNote() {
  if (!later.includes(usePathname())) return null;
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, padding: '7px 16px', fontSize: 13, color: 'var(--muted)', borderBottom: '1px solid var(--line)' }}>
      <span style={{ width: 6, height: 6, background: 'var(--accent-ink)' }} />
      A page for later. Some of its content is sample text.
    </div>
  );
}

'use client';
import { useEffect, useState } from 'react';

const accents = [
  { id: 'champagne', name: 'Cool champagne gold', c: '#d9cdb8' },
  { id: 'white-gold', name: 'White gold', c: '#dcdce0' },
  { id: 'teal', name: 'Teal', c: '#8fc4c6' },
];

export default function AccentSwitch() {
  const [cur, setCur] = useState('champagne');
  useEffect(() => { const s = localStorage.getItem('fb-accent'); if (accents.some(a => a.id === s)) setCur(s!); }, []);
  useEffect(() => { document.documentElement.dataset.accent = cur; localStorage.setItem('fb-accent', cur); }, [cur]);
  return (
    <div className="accent-switch" role="group" aria-label="Accent color">
      <span>Accent</span>
      {accents.map(a => <button key={a.id} title={a.name} aria-label={a.name} aria-pressed={cur === a.id} style={{ background: a.c }} onClick={() => setCur(a.id)} />)}
    </div>
  );
}

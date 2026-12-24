'use client';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { EVENTS, lessonTypes } from '@/lib/content';

// Form service address (Formspree or similar). Until it is set, the form says plainly that nothing was sent
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

export default function ContactForm() {
  const q = useSearchParams().get('type');
  const has = (part: (t: string) => string) => lessonTypes.findIndex(t => q?.toLowerCase().includes(part(t.toLowerCase())));
  const exact = has(t => t);
  const start = Math.max(0, exact >= 0 ? exact : has(t => t.split(' ')[0]));
  const [lt, setLt] = useState(start);
  const event = lessonTypes[lt] === EVENTS;
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<'' | 'preview' | 'failed'>('');
  // Thank-you shows only after the form service accepts the message
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get('company')) return; // filled in only by bots
    if (!ENDPOINT) return setProblem('preview');
    data.delete('company');
    data.set('interest', lessonTypes[lt]);
    setBusy(true); setProblem('');
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (res.ok) setSent(true); else setProblem('failed');
    } catch { setProblem('failed'); }
    setBusy(false);
  };
  return (
    <div style={{ background: 'var(--paper)', border: '1px solid var(--line)', padding: 'clamp(24px,4vw,48px)' }}>
      {sent ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, color: 'var(--head)', padding: '40px 0' }}>
          <span className="script" style={{ fontSize: 84, lineHeight: .9 }}>Thank you.</span>
          <p className="lead">Your inquiry about <strong style={{ color: 'var(--head)' }}>{lessonTypes[lt]}</strong> is on its way. Frederique will be in touch to find a time and place.</p>
          <button onClick={() => setSent(false)} style={{ all: 'unset', cursor: 'pointer', fontWeight: 600, borderBottom: '2px solid var(--accent-soft)', alignSelf: 'flex-start' }}>Send another inquiry</button>
        </div>
      ) : (
        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <span style={{ fontSize: 17, fontWeight: 600, color: 'var(--head)' }}>What are you interested in?</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{lessonTypes.map((t, i) => <button type="button" key={t} onClick={() => setLt(i)} style={{ cursor: 'pointer', padding: '10px 18px', borderRadius: 2, fontSize: 14, fontWeight: 500, border: '1px solid ' + (i === lt ? 'var(--btn)' : 'var(--rule)'), background: i === lt ? 'var(--btn)' : 'transparent', color: i === lt ? 'var(--on-btn)' : 'var(--head)' }}>{t}</button>)}</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: '28px 32px' }}>
            <label className="field">Name<input required name="name" placeholder="Your name" /></label>
            <label className="field">Email<input required type="email" name="email" placeholder="you@email.com" /></label>
            <label className="field">Phone <span style={{ fontWeight: 400, color: 'var(--muted)' }}>(optional)</span><input type="tel" name="phone" placeholder="(321) 555-0123" /></label>
            {event ? <>
              <label className="field">Who is it for?<select name="group"><option>Friends</option><option>Family</option><option>Team</option><option>Company</option></select></label>
              <label className="field">How many people?<input required type="number" min="2" inputMode="numeric" name="people" placeholder="12" /></label>
              <label className="field">When? <span style={{ fontWeight: 400, color: 'var(--muted)' }}>(a rough idea is fine)</span><input name="when" placeholder="A Saturday in March" /></label>
            </> : <label className="field">Experience<select name="experience"><option>New to golf</option><option>Recreational golfer</option><option>Experienced golfer</option></select></label>}
          </div>
          <label className="field">{event ? 'Anything else Frederique should know?' : 'Tell Frederique about your game'}<textarea name="message" rows={4} placeholder={event ? 'Place, occasion, whether people have played before...' : 'Goals, experience, anything about how your body moves...'} /></label>
          <input type="text" name="company" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} aria-hidden="true" />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 13, color: 'var(--muted)' }}>Interested in: <strong style={{ color: 'var(--head)' }}>{lessonTypes[lt]}</strong></span>
            <button type="submit" className="btn" disabled={busy}>{busy ? 'Sending…' : 'Send inquiry'}</button>
          </div>
          <p role="status" style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: 'var(--accent-ink)' }}>
            {problem === 'preview' && 'This form is still a preview, so nothing was sent.'}
            {problem === 'failed' && <>That didn’t go through. Please try again, or message <a href="https://www.instagram.com/frederiquebruell" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>@frederiquebruell</a> on Instagram.</>}
          </p>
        </form>
      )}
    </div>
  );
}

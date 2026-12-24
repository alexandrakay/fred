import { pageMeta } from '@/lib/seo';
import { Suspense } from 'react';
import Photo from '@/components/Photo';
import ContactForm from './ContactForm';

export const metadata = pageMeta({ title: 'Contact', description: 'Ask a question or book a golf lesson with Frederique Bruell in Melbourne, Merritt Island, Brevard County, or Seminole County, FL.', path: '/contact' });

const steps = ['Send an inquiry with a little about your game.', 'Frederique replies to find a time and location.', 'Your first lesson starts with a conversation.'];

export default function Book() {
  return (
    <div className="wrap contact-grid" style={{ paddingTop: 40 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32, color: 'var(--head)' }}>
        <span className="eyebrow">Contact</span>
        <h1 className="h1" style={{ fontSize: 'clamp(52px,5.6vw,88px)' }}>Let's talk about<br /><span className="script hl hl-script">your game.</span></h1>
        <div style={{ borderTop: '1px solid var(--line)' }}>{steps.map((s, i) => <div key={s} style={{ display: 'grid', gridTemplateColumns: '40px minmax(0,1fr)', gap: 12, padding: '16px 0', borderBottom: '1px solid var(--line)', fontSize: 15 }}><span className="mono accent-ink" style={{ fontSize: 11, paddingTop: 3 }}>0{i + 1}</span><span>{s}</span></div>)}</div>
      </div>
      <div className="contact-form"><Suspense><ContactForm /></Suspense></div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 15, color: 'var(--muted)' }}><span style={{ fontWeight: 600, color: 'var(--head)' }}>Serving</span><span>Melbourne, Merritt Island, Brevard County, and Seminole County</span></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 15, color: 'var(--muted)' }}><span style={{ fontWeight: 600, color: 'var(--head)' }}>Where she teaches</span><span>Back Nine and Rockledge Country Club</span></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 15, color: 'var(--muted)' }}><span style={{ fontWeight: 600, color: 'var(--head)' }}>Prices and packages</span><span>Ask in your message and Frederique will send the details.</span></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 15, color: 'var(--muted)' }}><span style={{ fontWeight: 600, color: 'var(--head)' }}>Instagram</span><a href="https://www.instagram.com/frederiquebruell" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', textUnderlineOffset: 4 }}>@frederiquebruell</a></div>
      </div>
      <div className="contact-photos">
        <Photo name="armConnection" sizes="(max-width:900px) 1px, 45vw" position="50% 22%" />
        <Photo name="filmingSwing" sizes="(max-width:900px) 1px, 45vw" position="50% 38%" />
      </div>
    </div>
  );
}

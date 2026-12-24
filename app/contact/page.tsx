import { pageMeta } from '@/lib/seo';
import { Suspense } from 'react';
import ContactForm from './ContactForm';

export const metadata = pageMeta({ title: 'Contact', description: 'Ask a question or book a golf lesson with Frederique Bruell in Melbourne, Merritt Island, Brevard County, or Seminole County, FL.', path: '/contact' });

export default function Contact() {
  return (
    <div className="wrap contact-grid" style={{ paddingTop: 'clamp(28px,5vw,72px)' }}>
      <div>
        <h1 className="h1">Let's talk about <span className="script" style={{ display: 'block', fontSize: '1.15em', lineHeight: 1.15 }}>your game.</span></h1>
        <p className="lead" style={{ marginTop: 24 }}>Send a little about your game. Frederique will reply to find a time and place.</p>
      </div>
      <div className="contact-form"><Suspense><ContactForm /></Suspense></div>
      <dl className="details">
        <div><dt>Where she teaches</dt><dd>Back Nine and Rockledge Country Club</dd></div>
        <div><dt>Serving</dt><dd>Melbourne, Merritt Island, Brevard County, and Seminole County</dd></div>
        <div><dt>Prices and packages</dt><dd>Ask in your message and Frederique will send the details.</dd></div>
        <div><dt>Instagram</dt><dd><a href="https://www.instagram.com/frederiquebruell" target="_blank" rel="noreferrer">@frederiquebruell</a></dd></div>
      </dl>
      <figure className="contact-quote"><blockquote>“Frederique was very fast in responding to messages. She was very clear and direct during our lesson, which was perfect.”</blockquote><figcaption>Chris C.</figcaption></figure>
    </div>
  );
}

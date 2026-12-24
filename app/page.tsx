import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import Reveal from '@/components/Reveal';
import RotatingWord from '@/components/RotatingWord';
import Photo from '@/components/Photo';
import { SwingSequence } from '@/components/Figures';
import { EVENTS, highlights, homeIntro, philosophy, programs } from '@/lib/content';

export const metadata = pageMeta({ title: 'Golf Lessons in Melbourne, FL', description: 'Personalized golf lessons in Melbourne, FL. Over 6,200 lessons taught to beginners, juniors, adults, and women, plus group and corporate events.', path: '/' });

const contact = (type: string) => '/contact?type=' + encodeURIComponent(type);

// The launch landing page: everything a new student needs, linking only to About and Contact
export default function Home() {
  return (
    <>
      <section className="wrap duo hero" style={{ paddingTop: 10 }}>
        <Reveal className="trim garnet">
          <span className="eyebrow">Golf instruction · Melbourne, FL</span>
          <h1 className="h1" style={{ fontSize: 'clamp(46px,5vw,80px)' }}>Better golf starts with understanding<br /><RotatingWord className="script hl hl-script" /></h1>
          <p className="lead">{homeIntro}</p>
          <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}><Link href="/contact" className="btn light">Book a Lesson</Link><a href="#coaching" className="link">See coaching ↓</a></div>
        </Reveal>
        <Reveal delay={120} className="photo-first"><Photo name="videoReview" hero sizes="(max-width:900px) 100vw, 54vw" position="50% 32%" /></Reveal>
      </section>

      <section className="wrap section duo">
        <Reveal><Photo name="filmingSwing" sizes="(max-width:900px) 100vw, 50vw" position="50% 40%" /></Reveal>
        <Reveal delay={120} className="trim">
          <h2 className="eyebrow" style={{ margin: 0 }}>The philosophy</h2>
          <p className="statement" style={{ fontSize: 'clamp(30px,2.9vw,44px)' }}>{philosophy.lead}</p>
          <p className="lead">{philosophy.body}</p>
        </Reveal>
      </section>

      <section id="coaching" className="wrap section" style={{ scrollMarginTop: 110 }}>
        <h2 className="h2" style={{ marginBottom: 32 }}>Coaching</h2>
        <div className="programs">
          {programs.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 90}>
              <Link href={contact(p.type)} className="program">
                <Photo name={p.photo} position={p.position} sizes="(max-width:600px) 100vw, 50vw" />
                <div className="label" style={{ background: p.tone }}><h3>{p.name}</h3><span className="arr" aria-hidden="true">→</span><p>{p.who}</p></div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" aria-label="Frederique demonstrating a swing"><SwingSequence /></section>

      <section className="wrap section">
        <Reveal className="trim garnet" style={{ alignItems: 'center', textAlign: 'center' }}>
          <h2 className="h2">Group &amp; corporate events</h2>
          <p className="lead" style={{ fontSize: 19 }}>Planning golf for friends, family, a team, or your company? Tell Frederique how many people and when.</p>
          <Link href={contact(EVENTS)} className="btn light" style={{ alignSelf: 'center' }}>Plan an event</Link>
        </Reveal>
      </section>

      <section className="wrap section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 24, flexWrap: 'wrap', marginBottom: 32 }}>
          <h2 className="h2">Career highlights</h2>
          <Link href="/about" className="link">About Frederique <span className="accent-ink">→</span></Link>
        </div>
        <ul className="highlights">{highlights.map((h, i) => <Reveal as="li" key={h.title} delay={(i % 4) * 80}><h3>{h.title}</h3><p>{h.body}</p></Reveal>)}</ul>
      </section>

      <section className="wrap section">
        <div className="cta-band">
          <h2 className="serif" style={{ margin: 0, fontWeight: 500, fontSize: 'clamp(48px,5.4vw,84px)', lineHeight: 1 }}>Let's build your <span className="script" style={{ color: 'var(--accent-soft)', fontSize: '1.2em' }}>better game.</span></h2>
          <Link href="/contact" className="btn light">Book a Lesson</Link>
        </div>
      </section>
    </>
  );
}

import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import Reveal from '@/components/Reveal';
import RotatingWord from '@/components/RotatingWord';
import Photo from '@/components/Photo';
import Programs from '@/components/Programs';
import { SwingSequence } from '@/components/Figures';
import { EVENTS, highlights, homeIntro, philosophy } from '@/lib/content';

export const metadata = pageMeta({ title: 'Golf Lessons in Melbourne, FL', description: 'Personalized golf lessons in Melbourne, FL. Over 6,200 lessons taught to beginners, juniors, adults, and women, plus group and corporate events.', path: '/' });

// The launch landing page: everything a new student needs, linking only to About and Contact
export default function Home() {
  return (
    <>
      <section className="cinema">
        <Photo name="videoReview" hero sizes="(max-width:900px) 100vw, 64vw" position="50% 27%" />
        <div className="wrap copy">
          <h1 className="h1">Better golf starts with understanding<br /><RotatingWord className="script" style={{ fontSize: '1.15em', lineHeight: 1.1 }} /></h1>
          <p className="lead">{homeIntro}</p>
          <div className="actions"><Link href="/contact" className="btn">Book a Lesson</Link><a href="#coaching" className="link">See coaching</a></div>
        </div>
      </section>

      <section className="wrap section overlap">
        <Reveal><Photo name="filmingSwing" sizes="(max-width:900px) 100vw, 58vw" position="50% 42%" /></Reveal>
        <Reveal delay={150} className="trim">
          <h2 className="h2">{philosophy.lead}</h2>
          <p className="lead">{philosophy.body}</p>
        </Reveal>
      </section>

      <section id="coaching" className="wrap section" style={{ scrollMarginTop: 90 }}>
        <h2 className="h2 title">Coaching</h2>
        <Programs />
      </section>

      <section className="section" aria-label="Frederique demonstrating a swing"><SwingSequence /></section>

      <section className="garnet-band">
        <div className="copy">
          <h2 className="h2">Group &amp; corporate events</h2>
          <p className="lead">Planning golf for friends, family, a team, or your company? Tell Frederique how many people and when.</p>
          <div className="actions"><Link href={'/contact?type=' + encodeURIComponent(EVENTS)} className="btn">Plan an event</Link></div>
        </div>
        <Photo name="setupHelp" sizes="(max-width:900px) 100vw, 50vw" position="50% 32%" />
      </section>

      <section className="wrap section highlights">
        <div>
          <h2 className="h2">Career highlights</h2>
          <Link href="/about" className="link">About Frederique</Link>
        </div>
        <ul>{highlights.map(h => <li key={h.title}><h3>{h.title}</h3><p>{h.body}</p></li>)}</ul>
      </section>

      <section className="wrap section closing">
        <h2 className="h2">Let's build your <span className="script" style={{ fontSize: '1.2em' }}>better game.</span></h2>
        <Link href="/contact" className="btn">Book a Lesson</Link>
      </section>
    </>
  );
}

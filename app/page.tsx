import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import Image from 'next/image';
import ArrowLink from '@/components/ArrowLink';
import Cinema from '@/components/Cinema';
import Finale from '@/components/Finale';
import Halves from '@/components/Halves';
import Lit from '@/components/Lit';
import Panels from '@/components/Panels';
import PhotoBanner from '@/components/PhotoBanner';
import RotatingWord from '@/components/RotatingWord';
import Spotlight from '@/components/Spotlight';
import { cutouts } from '@/lib/photos';
import { EVENTS, credentials, highlights, homeIntro, philosophy } from '@/lib/content';

export const metadata = pageMeta({ title: 'Golf Lessons in Melbourne, FL', description: 'Personalized golf lessons in Melbourne, FL. Over 6,200 lessons taught to beginners, juniors, adults, and women, plus group and corporate events.', path: '/' });

// The launch landing page: everything a new student needs, linking only to About and Contact
export default function Home() {
  return (
    <>
      <Cinema photo="heroReview" position="50% 20%" foot={<dl className="wrap proof">{credentials.map(c => <div key={c.big}><dt>{c.big}</dt><dd>{c.small}</dd></div>)}</dl>}>
        <h1 className="h1">Better golf starts<br /><span className="soft">with understanding</span><br /><RotatingWord className="script" style={{ fontSize: '1.15em', lineHeight: 1.1 }} /></h1>
        <p className="lead">{homeIntro}</p>
        <div className="actions"><Link href="/contact" className="btn">Book a Lesson</Link><a href="#coaching" className="btn ghost">See coaching</a></div>
      </Cinema>

      <section className="wrap feature">
        <div className="framed"><Image {...cutouts.smile} alt={cutouts.smile.alt} sizes="(max-width:900px) 90vw, 40vw" /></div>
        <div className="feature-copy">
          <h2 className="kicker">The philosophy</h2>
          <Lit className="h2">{philosophy.lead}</Lit>
          <p className="lead">{philosophy.body}</p>
          <ArrowLink href="/about">About Frederique</ArrowLink>
        </div>
      </section>

      <section id="coaching" style={{ scrollMarginTop: 90 }}>
        <h2 className="h2 centered">Coaching</h2>
        <Panels />
      </section>

      <Halves photo="setupHelp" position="50% 34%" flip>
        <h2 className="h2">Group &amp; corporate events</h2>
        <p className="lead">Planning golf for friends, family, a team, or your company? Tell Frederique how many people and when.</p>
        <ArrowLink href={'/contact?type=' + encodeURIComponent(EVENTS)}>Plan an event</ArrowLink>
      </Halves>
      <PhotoBanner />

      <section className="wrap section record">
        <div className="record-head"><h2 className="h2">Career highlights</h2></div>
        <ul>{highlights.map(h => <li key={h.title}><h3>{h.title}</h3><p>{h.body}</p></li>)}</ul>
      </section>

      <Spotlight />
      <Finale>Let's build your <span className="script">better game.</span></Finale>
    </>
  );
}

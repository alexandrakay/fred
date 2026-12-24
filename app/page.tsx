import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import Image from 'next/image';
import ArrowLink from '@/components/ArrowLink';
import Cinema from '@/components/Cinema';
import Flow from '@/components/Flow';
import Finale from '@/components/Finale';
import Halves from '@/components/Halves';
import Lit from '@/components/Lit';
import Panels from '@/components/Panels';
import PhotoBanner from '@/components/PhotoBanner';
import RotatingWord from '@/components/RotatingWord';
import Spotlight from '@/components/Spotlight';
import { cutouts } from '@/lib/photos';
import { EVENTS, about, credentials, homeIntro, philosophy } from '@/lib/content';

export const metadata = pageMeta({ title: 'Golf Lessons in Melbourne, FL', description: 'Personalized golf lessons in Melbourne, FL. Over 6,200 lessons taught to beginners, juniors, adults, and women, plus group and corporate events.', path: '/' });

// The launch landing page: everything a new student needs, linking only to About and Contact
export default function Home() {
  return (
    <Flow>
      <Cinema photo="videoReview" position="50% 20%" foot={<dl className="wrap proof">{credentials.map(c => <div key={c.big}><dt>{c.big}</dt><dd>{c.small}</dd></div>)}</dl>}>
        <h1 className="h1">Better golf starts<br /><span className="soft">with understanding</span><br /><RotatingWord className="script" style={{ fontSize: '1.15em', lineHeight: 1.1 }} /></h1>
        <p className="lead">{homeIntro}</p>
        <div className="actions"><Link href="/contact" className="btn">Book a Lesson</Link><a href="#coaching" className="btn ghost">See coaching</a></div>
      </Cinema>

      <section className="wrap feature" data-tone="light">
        <div className="framed"><Image {...cutouts.smile} alt={cutouts.smile.alt} sizes="(max-width:900px) 90vw, 40vw" /></div>
        <div className="feature-copy">
          <h2 className="h2">{about.approach.lead}</h2>
          <p className="lead">{about.approach.body}</p>
          <ArrowLink href="/about">Meet Frederique</ArrowLink>
        </div>
      </section>

      <section id="coaching" data-tone="dark" style={{ scrollMarginTop: 90 }}>
        <h2 className="h2 centered">Coaching</h2>
        <Panels />
      </section>

      <section data-tone="light">
        <div className="wrap creed">
          <h2 className="kicker">The philosophy</h2>
          <Lit className="h2">{philosophy.lead}</Lit>
          <p className="lead">{philosophy.body}</p>
        </div>
        <PhotoBanner />
      </section>

      <div data-tone="dark">
        <Halves photo="simulator" position="50% 40%" flip>
          <h2 className="h2">Group &amp; corporate events</h2>
          <p className="lead">Planning golf for friends, family, a team, or your company? Tell Frederique how many people and when.</p>
          <ArrowLink href={'/contact?type=' + encodeURIComponent(EVENTS)}>Plan an event</ArrowLink>
        </Halves>
        <Spotlight />
        <Finale>Let's build your <span className="script">better game.</span></Finale>
      </div>
    </Flow>
  );
}

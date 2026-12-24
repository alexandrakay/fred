import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import ArrowLink from '@/components/ArrowLink';
import CoachingList from '@/components/CoachingList';
import Cinema from '@/components/Cinema';
import Finale from '@/components/Finale';
import Lit from '@/components/Lit';
import PhotoBanner from '@/components/PhotoBanner';
import Reveal from '@/components/Reveal';
import RotatingWord from '@/components/RotatingWord';
import Row from '@/components/Row';
import Scene from '@/components/Scene';
import Voices from '@/components/Voices';
import { EVENTS, about, homeIntro, philosophy } from '@/lib/content';

export const metadata = pageMeta({ title: 'Golf Lessons in Melbourne, FL', description: 'Personalized golf lessons in Melbourne, FL. Over 6,200 lessons taught to beginners, juniors, adults, and women, plus group and corporate events.', path: '/' });

// The launch landing page: everything a new student needs, linking only to About and Contact
export default function Home() {
  return (
    <>
      <Cinema photo="videoReviewWide" position="80% 30%">
        <h1 className="h1">Better golf starts with understanding<br /><RotatingWord className="script" style={{ fontSize: '1.15em', lineHeight: 1.1 }} /></h1>
        <p className="lead">{homeIntro}</p>
        <div className="actions"><Link href="/contact" className="btn">Book a Lesson</Link><a href="#coaching" className="link">See coaching</a></div>
      </Cinema>

      <section className="wrap creed">
        <h2 className="kicker">The philosophy</h2>
        <div>
          <Lit className="h2">{philosophy.lead}</Lit>
          <p className="lead">{philosophy.body}</p>
        </div>
      </section>

      <section id="coaching" className="wrap" style={{ scrollMarginTop: 90 }}>
        <Reveal><h2 className="h2 title">Coaching</h2></Reveal>
        <CoachingList />
      </section>

      <section className="approach">
        <Row photo="juniorExtension" position="50% 58%">
          <h2 className="h2">{about.approach.lead}</h2>
          <p className="lead">{about.approach.body}</p>
          <ArrowLink href="/about">Meet Frederique</ArrowLink>
        </Row>
      </section>

      <Voices />

      <Scene photo="simulator" position="50% 62%">
        <h2 className="h2">Group &amp; corporate events</h2>
        <p className="lead">Planning golf for friends, family, a team, or your company? Tell Frederique how many people and when.</p>
        <ArrowLink href={'/contact?type=' + encodeURIComponent(EVENTS)}>Plan an event</ArrowLink>
      </Scene>
      <PhotoBanner />
      <Finale>Let's build your <span className="script">better game.</span></Finale>
    </>
  );
}

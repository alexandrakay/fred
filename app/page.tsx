import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import Cinema from '@/components/Cinema';
import Lit from '@/components/Lit';
import Reveal from '@/components/Reveal';
import RotatingWord from '@/components/RotatingWord';
import Photo from '@/components/Photo';
import PhotoBanner from '@/components/PhotoBanner';
import Quote from '@/components/Quote';
import { EVENTS, credentials, highlights, homeIntro, philosophy, programs, testimonials } from '@/lib/content';

export const metadata = pageMeta({ title: 'Golf Lessons in Melbourne, FL', description: 'Personalized golf lessons in Melbourne, FL. Over 6,200 lessons taught to beginners, juniors, adults, and women, plus group and corporate events.', path: '/' });

const contact = (type: string) => '/contact?type=' + encodeURIComponent(type);

// The launch landing page: everything a new student needs, linking only to About and Contact
export default function Home() {
  return (
    <>
      <Cinema photo="videoReview" position="50% 20%" foot={<dl className="wrap proof">{credentials.map(c => <div key={c.big}><dt>{c.big}</dt><dd>{c.small}</dd></div>)}</dl>}>
        <h1 className="h1">Better golf starts<br /><span className="soft">with understanding</span><br /><RotatingWord className="script" style={{ fontSize: '1.15em', lineHeight: 1.1 }} /></h1>
        <p className="lead">{homeIntro}</p>
        <div className="actions"><Link href="/contact" className="btn">Book a Lesson</Link><a href="#coaching" className="btn ghost">See coaching</a></div>
      </Cinema>

      <PhotoBanner />

      <section className="wrap section pair">
        <div className="rim">
          <h2 className="kicker">The philosophy</h2>
          <Lit className="h2">{philosophy.lead}</Lit>
          <p className="lead">{philosophy.body}</p>
        </div>
        <Reveal><Photo name="filmingSwing" sizes="(max-width:900px) 100vw, 42vw" position="60% 45%" /></Reveal>
      </section>

      <section id="coaching" className="wrap section" style={{ scrollMarginTop: 90 }}>
        <h2 className="h2 title">Coaching</h2>
        <div className="bento">
          {programs.map((p, i) => (
            <Reveal key={p.id} delay={i * 70}>
              <Link href={contact(p.type)} className="tile">
                <Photo name={p.photo} position={p.position} sizes="(max-width:700px) 100vw, 42vw" />
                <div><h3>{p.name}</h3><p>{p.who}</p></div>
                <span className="go" aria-hidden="true">→</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <Reveal className="ember">
          <div className="copy">
            <h2 className="h2">Group &amp; corporate events</h2>
            <p className="lead">Planning golf for friends, family, a team, or your company? Tell Frederique how many people and when.</p>
            <div className="actions"><Link href={contact(EVENTS)} className="btn">Plan an event</Link></div>
          </div>
          <Photo name="setupHelp" sizes="(max-width:900px) 100vw, 50vw" position="50% 34%" />
        </Reveal>
      </section>

      <section className="wrap section">
        <div className="title between"><h2 className="h2">Career highlights</h2><Link href="/about" className="btn ghost">About Frederique</Link></div>
        <ul className="ledger">{highlights.map(h => <li key={h.title}><h3>{h.title}</h3><p>{h.body}</p></li>)}</ul>
      </section>

      <section className="wrap section">
        <div className="title between"><h2 className="h2">What students say</h2><Link href="/testimonials" className="btn ghost">All testimonials</Link></div>
        <div className="voices">{['Thomas M.', 'DuBois J.', 'Mark S.'].map(n => <Quote key={n} {...testimonials.find(t => t.name === n)!} />)}</div>
      </section>

      <section className="wrap section">
        <div className="finale">
          <h2 className="h2">Let's build your <span className="script">better game.</span></h2>
          <Link href="/contact" className="btn">Book a Lesson</Link>
        </div>
      </section>
    </>
  );
}

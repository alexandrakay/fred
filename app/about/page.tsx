import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import Reveal from '@/components/Reveal';
import Photo from '@/components/Photo';
import { about, philosophy } from '@/lib/content';

export const metadata = pageMeta({ title: 'About Frederique Bruell', description: 'Frederique Bruell has taught over 6,200 golf lessons in eight years of coaching, with instruction built around how you move and how you learn.', path: '/about' });

export default function About() {
  return (
    <>
      <section className="cinema">
        <Photo name="armConnection" hero sizes="(max-width:900px) 100vw, 64vw" position="50% 27%" />
        <div className="wrap copy">
          <h1 className="h1">Dedicated to Coaching.<br />Shaped by Competition.</h1>
          <p className="lead">{about.intro}</p>
        </div>
      </section>

      <section className="wrap section collage">
        <Reveal><Photo name="gripHelp" sizes="(max-width:900px) 60vw, 38vw" position="60% 20%" /></Reveal>
        <Reveal delay={120}><Photo name="setupHelp" sizes="(max-width:900px) 40vw, 24vw" position="60% 40%" /></Reveal>
        <div className="copy">
          <h2 className="h2">{about.approach.lead}</h2>
          <p className="lead">{about.approach.body}</p>
        </div>
      </section>

      <section className="garnet-band">
        <Photo name="swing3" sizes="(max-width:900px) 100vw, 50vw" position="60% 30%" />
        <div className="copy">
          <h2 className="h2">Her story</h2>
          {about.story.map(p => <p key={p} className="lead">{p}</p>)}
        </div>
      </section>

      <section className="wrap section">
        <Reveal as="blockquote" className="trim words">
          <p className="h2">“{philosophy.lead}</p>
          <p className="lead">{philosophy.body}”</p>
          <span className="script">Frederique</span>
        </Reveal>
      </section>

      <section className="section sequence" tabIndex={0} role="group" aria-label="Photos from lessons">
        {([['extensionDrill', '50% 20%'], ['filmingSwing', '50% 45%'], ['armDrill', '50% 30%']] as const).map(([name, position], i) => <Reveal key={name} delay={i * 120}><Photo name={name} position={position} sizes="(max-width:700px) 78vw, 33vw" style={{ aspectRatio: '5/6' }} /></Reveal>)}
      </section>

      <section className="wrap section closing">
        <h2 className="h2">Start with a <span className="script" style={{ fontSize: '1.2em' }}>conversation.</span></h2>
        <Link href="/contact" className="btn">Book a Lesson</Link>
      </section>
    </>
  );
}

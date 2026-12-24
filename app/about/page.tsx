import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import Reveal from '@/components/Reveal';
import Photo from '@/components/Photo';
import { about, philosophy } from '@/lib/content';

export const metadata = pageMeta({ title: 'About Frederique Bruell', description: 'Frederique Bruell has taught over 6,200 golf lessons in eight years of coaching, with instruction built around how you move and how you learn.', path: '/about' });

export default function About() {
  return (
    <>
      <section className="wrap duo hero" style={{ paddingTop: 10 }}>
        <Reveal className="trim garnet">
          <span className="eyebrow">About Frederique</span>
          <h1 className="h1" style={{ fontSize: 'clamp(46px,5vw,80px)' }}>Dedicated to Coaching. Shaped by <span className="script hl hl-script">Competition.</span></h1>
          <p className="lead">{about.intro}</p>
        </Reveal>
        <Reveal delay={120} className="photo-first"><Photo name="armConnection" hero sizes="(max-width:900px) 100vw, 54vw" position="50% 35%" /></Reveal>
      </section>

      <section className="wrap section duo">
        <Reveal><Photo name="gripHelp" sizes="(max-width:900px) 100vw, 50vw" position="50% 25%" /></Reveal>
        <Reveal delay={120} className="trim">
          <h2 className="eyebrow" style={{ margin: 0 }}>How she teaches</h2>
          <p className="statement" style={{ fontSize: 'clamp(32px,3.4vw,52px)' }}>{about.approach.lead}</p>
          <p className="lead">{about.approach.body}</p>
        </Reveal>
      </section>

      <section className="wrap section duo">
        <Reveal className="trim">
          <h2 className="eyebrow" style={{ margin: 0 }}>Her story</h2>
          <p className="statement" style={{ fontSize: 'clamp(28px,2.5vw,38px)' }}>{about.story[0]}</p>
          <p className="lead">{about.story[1]}</p>
        </Reveal>
        <Reveal delay={120} className="photo-first"><Photo name="swing3" sizes="(max-width:900px) 100vw, 50vw" position="50% 30%" /></Reveal>
      </section>

      <section className="wrap section">
        <Reveal as="blockquote" className="trim garnet" style={{ margin: 0 }}>
          <h2 className="eyebrow" style={{ margin: 0 }}>In her words</h2>
          <p className="statement" style={{ fontSize: 'clamp(30px,3.2vw,50px)', maxWidth: '26em' }}>“{philosophy.lead}</p>
          <p className="lead">{philosophy.body}”</p>
          <span className="script" style={{ fontSize: 48, lineHeight: 1 }}>Frederique</span>
        </Reveal>
        <div className="strip" style={{ marginTop: 10 }}>
          {([['setupHelp', '50% 40%'], ['extensionDrill', '50% 25%'], ['filmingSwing', '50% 45%']] as const).map(([name, position], i) => <Reveal key={name} delay={i * 120}><Photo name={name} position={position} sizes="33vw" style={{ aspectRatio: '4/5' }} /></Reveal>)}
        </div>
      </section>

      <section className="wrap section">
        <div className="cta-band">
          <h2 className="serif" style={{ margin: 0, fontWeight: 500, fontSize: 'clamp(44px,5vw,76px)', lineHeight: 1 }}>Start with a <span className="script" style={{ color: 'var(--accent-soft)', fontSize: '1.2em' }}>conversation.</span></h2>
          <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}><Link href="/contact" className="btn light">Book a Lesson</Link><Link href="/#coaching" style={{ fontWeight: 600 }}>See coaching programs</Link></div>
        </div>
      </section>
    </>
  );
}

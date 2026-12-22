import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import Reveal from '@/components/Reveal';
import RotatingWord from '@/components/RotatingWord';
import Photo from '@/components/Photo';
import { Method, SwingSequence } from '@/components/Figures';
import { credentials, programs, philosophy } from '@/lib/content';

export const metadata = pageMeta({ title: 'Golf Lessons in Melbourne, FL', description: "Individualized golf lessons in Melbourne, FL from a former Division I captain. Private, junior, adult, and women's coaching in Brevard County.", path: '/' });

// The launch landing page: everything a new student needs, linking only to About and Contact
export default function Home() {
  return (
    <>
      <section className="wrap split" style={{ paddingTop: 24 }}>
        <Reveal style={{ display: 'flex', flexDirection: 'column', gap: 36, paddingBottom: 12 }}>
          <span className="eyebrow">Golf instruction · Melbourne, FL</span>
          <h1 className="h1">Better golf starts with understanding<br /><RotatingWord className="script hl hl-script" /></h1>
          <p className="lead" style={{ maxWidth: 400 }}>Individualized coaching from a former Division I captain and Ohio State Amateur Champion.</p>
          <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}><Link href="/contact" className="btn">Book a Lesson</Link><a href="#coaching" className="link">See coaching ↓</a></div>
        </Reveal>
        <Reveal delay={120}><Photo name="videoReview" hero sizes="(max-width:900px) 100vw, 58vw" position="50% 32%" style={{ height: 'min(78vh,760px)' }} /></Reveal>
      </section>

      <Reveal className="wrap stats" style={{ marginTop: 96 }}>
        {credentials.map(c => <div key={c.big} className="stat"><b style={{ fontStyle: c.italic ? 'italic' : 'normal' }}>{c.big}</b><span>{c.small}</span></div>)}
      </Reveal>

      <section className="wrap section" style={{ display: 'flex', flexDirection: 'column', gap: 64 }}>
        <div className="label-col">
          <span className="eyebrow" style={{ paddingTop: 14 }}>The philosophy</span>
          <Reveal style={{ display: 'flex', flexDirection: 'column', gap: 28 }}><p className="statement">{philosophy.lead}</p><p className="lead" style={{ maxWidth: 640 }}>{philosophy.body}</p></Reveal>
        </div>
        <Method titleStyle={{ fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: 30, lineHeight: 1.05 }} />
        <SwingSequence />
      </section>

      <section id="coaching" className="wrap section" style={{ scrollMarginTop: 110 }}>
        <span className="eyebrow" style={{ display: 'block', marginBottom: 28 }}>Coaching</span>
        <div className="rows">
          {programs.map((p, i) => <Link key={p.id} href={'/contact?type=' + encodeURIComponent(p.name)} className="row"><span className="mono" style={{ fontSize: 11 }}>0{i + 1}</span><span className="name" style={{ fontStyle: p.italic ? 'italic' : 'normal' }}>{p.name}</span><span className="desc">{p.who}</span><span className="arr accent-ink" style={{ fontSize: 20 }}>→</span></Link>)}
        </div>
      </section>

      <section className="wrap section split rev" style={{ alignItems: 'center' }}>
        <Reveal><Photo name="filmingSwing" sizes="(max-width:900px) 100vw, 58vw" position="50% 45%" style={{ aspectRatio: '5/4' }} /></Reveal>
        <Reveal delay={120} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <span className="eyebrow">About Frederique</span>
          <h2 className="h2">A competitor who coaches <span className="script" style={{ fontSize: '1.2em' }}>the person.</span></h2>
          <p className="lead">Frederique played Division I golf, won a state amateur title, and spent eight years competing professionally. Now she teaches across Brevard and Seminole Counties.</p>
          <Link href="/about" className="link">Read her story <span className="accent-ink">→</span></Link>
        </Reveal>
      </section>

      <section className="section" style={{ margin: '140px var(--pad) 0' }}>
        <div className="cta-band">
          <h2 className="serif" style={{ margin: 0, fontWeight: 500, fontSize: 'clamp(48px,5.4vw,84px)', lineHeight: 1 }}>Let's build your <span className="script" style={{ color: 'var(--accent-soft)', fontSize: '1.2em' }}>better game.</span></h2>
          <Link href="/contact" className="btn light">Book a Lesson</Link>
        </div>
      </section>
    </>
  );
}

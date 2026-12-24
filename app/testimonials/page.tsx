import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import Cinema from '@/components/Cinema';
import Quote from '@/components/Quote';
import { testimonials } from '@/lib/content';

export const metadata = pageMeta({ title: 'Student Testimonials', description: 'Students on their golf lessons with Frederique Bruell in Melbourne, FL.', path: '/testimonials' });

export default function Testimonials() {
  return (
    <>
      <Cinema photo="filmingSwing" position="60% 40%">
        <h1 className="h1">What students <span className="script" style={{ fontSize: '1.15em' }}>say.</span></h1>
        <p className="lead">Seven golfers on their lessons with Frederique, in their own words.</p>
      </Cinema>
      <section className="wrap section wall" aria-label="Testimonials">{testimonials.map(t => <Quote key={t.name} {...t} />)}</section>
      <section className="wrap section">
        <div className="finale">
          <h2 className="h2">Start with a <span className="script">conversation.</span></h2>
          <Link href="/contact" className="btn">Book a Lesson</Link>
        </div>
      </section>
    </>
  );
}

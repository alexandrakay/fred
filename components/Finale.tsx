import Link from 'next/link';
import Reveal from './Reveal';

export default function Finale({ children }: { children: React.ReactNode }) {
  return <section className="finale"><Reveal><h2 className="h2">{children}</h2></Reveal><Reveal delay={120}><Link href="/contact" className="btn">Book a Lesson</Link></Reveal></section>;
}

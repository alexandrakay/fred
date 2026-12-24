import Link from 'next/link';

export default function Finale({ children }: { children: React.ReactNode }) {
  return <section className="finale"><h2 className="h2">{children}</h2><Link href="/contact" className="btn">Book a Lesson</Link></section>;
}

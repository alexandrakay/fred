import Link from 'next/link';

// Text link with an arrow passing out of a burgundy ring; the arrow slides on hover
export default function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="arrow-link">
      <span>{children}</span>
      <svg width="52" height="36" viewBox="0 0 52 36" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="18" cy="18" r="17" /><path d="M16 18h33m-6-6 6 6-6 6" /></svg>
    </Link>
  );
}

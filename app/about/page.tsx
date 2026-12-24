import { pageMeta } from '@/lib/seo';
import Cinema from '@/components/Cinema';
import Lit from '@/components/Lit';
import Finale from '@/components/Finale';
import Halves from '@/components/Halves';
import PhotoBanner from '@/components/PhotoBanner';
import { about, philosophy } from '@/lib/content';

export const metadata = pageMeta({ title: 'About Frederique Bruell', description: 'Frederique Bruell has taught over 6,200 golf lessons in eight years of coaching, with instruction built around how you move and how you learn.', path: '/about' });

export default function About() {
  return (
    <>
      <Cinema photo="heroConnection" position="50% 22%">
        <h1 className="h1">Dedicated to Coaching.<br /><span className="soft">Shaped by Competition.</span></h1>
        <p className="lead">{about.intro}</p>
      </Cinema>

      <Halves photo="gripHelp" position="60% 30%">
        <h2 className="h2">{about.approach.lead}</h2>
        <p className="lead">{about.approach.body}</p>
      </Halves>
      <Halves photo="swing3" position="60% 20%" flip>
        <h2 className="h2">Her story</h2>
        {about.story.map(p => <p key={p} className="lead">{p}</p>)}
      </Halves>

      <blockquote className="wrap words">
        <Lit className="h2">{'“' + philosophy.lead}</Lit>
        <p className="lead">{philosophy.body}”</p>
        <span className="script">Frederique</span>
      </blockquote>

      <PhotoBanner />
      <Finale>Start with a <span className="script">conversation.</span></Finale>
    </>
  );
}

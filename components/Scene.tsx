import Photo from './Photo';
import Reveal from './Reveal';
import type { PhotoName } from '@/lib/photos';

// A section that is one large picture, with the words in its dark side
export default function Scene({ photo, position, children }: { photo: PhotoName; position?: string; children: React.ReactNode }) {
  return (
    <section className="scene">
      <Photo name={photo} position={position} sizes="(max-width:900px) 100vw, 60vw" />
      <Reveal className="wrap scene-copy">{children}</Reveal>
    </section>
  );
}

import Photo from './Photo';
import Reveal from './Reveal';
import type { PhotoName } from '@/lib/photos';

// Edge-to-edge row: photo on one half, words on the other
export default function Halves({ photo, position, flip = false, children }: { photo: PhotoName; position?: string; flip?: boolean; children: React.ReactNode }) {
  return (
    <section className={'halves night' + (flip ? ' flip' : '')}>
      <Photo name={photo} position={position} sizes="(max-width:900px) 100vw, 50vw" />
      <Reveal className="halves-copy">{children}</Reveal>
    </section>
  );
}

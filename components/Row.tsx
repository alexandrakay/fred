import Photo from './Photo';
import Reveal from './Reveal';
import type { PhotoName } from '@/lib/photos';

// A photo beside a short text, both inside the page margins. The photo uncovers itself as it scrolls in
export default function Row({ photo, position, flip = false, children }: { photo: PhotoName; position?: string; flip?: boolean; children: React.ReactNode }) {
  return (
    <div className={'wrap duo' + (flip ? ' flip' : '')}>
      <Reveal className="uncover"><Photo name={photo} position={position} sizes="(max-width:900px) 100vw, 46vw" /></Reveal>
      <Reveal delay={120} className="duo-copy">{children}</Reveal>
    </div>
  );
}

import Image from 'next/image';
import { photos, type PhotoName } from '@/lib/photos';

// The parent sets the box (aspect ratio or height); the photo always fills it
export default function Photo({ name, sizes, position = '50% 50%', priority = false, play = false, style, children }: { name: PhotoName; sizes: string; position?: string; priority?: boolean; play?: boolean; style?: React.CSSProperties; children?: React.ReactNode }) {
  const p = photos[name];
  return (
    <div className="photo" style={style}>
      <Image src={p.src} alt={p.alt} fill sizes={sizes} preload={priority} style={{ objectPosition: position }} />
      {children}
      {play && <span className="play" aria-hidden="true">▶</span>}
    </div>
  );
}

import Image from 'next/image';
import { photos, type PhotoName } from '@/lib/photos';

// The parent sets the box (aspect ratio or height); the photo always fills it. `hero` preloads it and opens it like a shutter
export default function Photo({ name, sizes, position = '50% 50%', hero = false, play = false, className = '', style, children }: { name: PhotoName; sizes: string; position?: string; hero?: boolean; play?: boolean; className?: string; style?: React.CSSProperties; children?: React.ReactNode }) {
  const p = photos[name];
  return (
    <div className={'photo' + (hero ? ' hero-photo' : '') + (className && ' ' + className)} style={style}>
      <Image src={p.src} alt={p.alt} fill sizes={sizes} preload={hero} style={{ objectPosition: position }} />
      {children}
      {play && <span className="play" aria-hidden="true">▶</span>}
    </div>
  );
}

import Photo from './Photo';
import type { PhotoName } from '@/lib/photos';

// First screen: words on black, the photo fading into it from the right
export default function Cinema({ photo, position, children }: { photo: PhotoName; position: string; children: React.ReactNode }) {
  return (
    <section className="cinema">
      <Photo name={photo} hero sizes="(max-width:900px) 100vw, 64vw" position={position} />
      <div className="wrap copy">{children}</div>
    </section>
  );
}

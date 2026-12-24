import Photo from './Photo';
import type { PhotoName } from '@/lib/photos';

// First screen: one picture from edge to edge, behind the menu too, with the words on its dark side
export default function Cinema({ photo, position, children }: { photo: PhotoName; position: string; children: React.ReactNode }) {
  return (
    <section className="cinema">
      <Photo name={photo} hero sizes="(max-width:900px) 200vw, 100vw" position={position} />
      <div className="wrap copy">{children}</div>
    </section>
  );
}

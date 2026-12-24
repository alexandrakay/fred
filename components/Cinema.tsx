import Photo from './Photo';
import type { PhotoName } from '@/lib/photos';

// First screen: the photo stands on the right, and a blurred copy of it carries its light across the whole width
export default function Cinema({ photo, position, children, foot }: { photo: PhotoName; position: string; children: React.ReactNode; foot?: React.ReactNode }) {
  return (
    <section className="cinema night">
      <div className="haze" aria-hidden="true"><Photo name={photo} sizes="200px" /></div>
      <Photo name={photo} hero sizes="(max-width:900px) 100vw, 66vw" position={position} />
      <div className="wrap copy"><div className="edge">{children}</div></div>
      {foot}
    </section>
  );
}

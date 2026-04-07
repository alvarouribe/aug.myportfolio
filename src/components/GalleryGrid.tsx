import type { Gallery } from '@/data/galleries';
import GalleryCard from './GalleryCard';

interface Props {
  galleries: Gallery[];
}

export default function GalleryGrid({ galleries }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-gray-100">
      {galleries.map((gallery) => (
        <GalleryCard key={gallery.slug} gallery={gallery} />
      ))}
    </div>
  );
}

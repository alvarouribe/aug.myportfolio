import type { Metadata } from 'next';
import { galleries } from '@/data/galleries';
import GalleryGrid from '@/components/GalleryGrid';

export const metadata: Metadata = {
  title: 'Alvaro Uribe – Photography',
};

// Photography page shows all galleries (same as work in this case)
export default function PhotographyPage() {
  return (
    <div className="pt-14">
      <GalleryGrid galleries={galleries} />
    </div>
  );
}

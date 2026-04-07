import Link from 'next/link';
import Image from 'next/image';
import type { Gallery } from '@/data/galleries';

interface Props {
  gallery: Gallery;
}

export default function GalleryCard({ gallery }: Props) {
  const coverSrc = `/images/covers/${gallery.slug}.jpg`;

  return (
    <Link href={`/${gallery.slug}`} className="group block relative overflow-hidden bg-gray-100">
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={coverSrc}
          alt={gallery.title}
          fill
          sizes="(max-width: 640px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
      </div>
      {/* Details */}
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/60 to-transparent sm:block hidden">
        <p className="text-white text-sm font-medium leading-tight">{gallery.title}</p>
        <p className="text-white/70 text-xs mt-0.5">{gallery.year}</p>
      </div>
      {/* Always visible on mobile */}
      <div className="sm:hidden p-3 bg-white">
        <p className="text-sm font-medium leading-tight">{gallery.title}</p>
        <p className="text-xs text-gray-400 mt-0.5">{gallery.year}</p>
      </div>
    </Link>
  );
}

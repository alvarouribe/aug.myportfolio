'use client';
import { useState, useCallback } from 'react';
import Image from 'next/image';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import type { GalleryPhoto } from '@/data/galleries';

interface Props {
  photos: GalleryPhoto[];
}

export default function PhotoGrid({ photos }: Props) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const openLightbox = useCallback((i: number) => {
    setIndex(i);
    setOpen(true);
  }, []);

  const slides = photos.map((p) => ({ src: p.src }));

  return (
    <>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-1 space-y-1">
        {photos.map((photo, i) => (
          <div
            key={photo.id}
            className="break-inside-avoid cursor-pointer overflow-hidden group bg-neutral-100"
            onClick={() => openLightbox(i)}
          >
            <Image
              src={photo.src}
              alt=""
              width={1200}
              height={800}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="w-full h-auto object-cover transition-opacity duration-200 group-hover:opacity-90"
              style={{ display: 'block' }}
              placeholder="blur"
              blurDataURL="data:image/gif;base64,R0lGODlhAQABAIAAAMLCwgAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw=="
            />
          </div>
        ))}
      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={slides}
        styles={{
          container: { backgroundColor: 'rgba(255,255,255,0.96)' },
        }}
      />
    </>
  );
}

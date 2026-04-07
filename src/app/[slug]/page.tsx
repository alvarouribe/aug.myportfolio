import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { galleries } from '@/data/galleries';
import PhotoGrid from '@/components/PhotoGrid';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return galleries.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const gallery = galleries.find((g) => g.slug === slug);
  if (!gallery) return {};
  return {
    title: `Alvaro Uribe – ${gallery.title}`,
    openGraph: {
      title: `Alvaro Uribe – ${gallery.title}`,
      images: [`/images/covers/${gallery.slug}.jpg`],
    },
  };
}

export default async function GalleryPage({ params }: Props) {
  const { slug } = await params;
  const gallery = galleries.find((g) => g.slug === slug);
  if (!gallery) notFound();

  return (
    <div className="pt-14">
      {/* Page header */}
      <div className="px-8 pt-10 pb-6">
        <h1 className="text-xl font-medium tracking-wide">{gallery.title}</h1>
        {gallery.textModule && (
          <p className="mt-2 text-sm text-gray-500">{gallery.textModule}</p>
        )}
      </div>

      {/* Hero image(s) */}
      {gallery.heroImages.length > 0 && (
        <div className="mb-1">
          {gallery.heroImages.map((src, i) => (
            <div key={i} className="relative w-full" style={{ aspectRatio: '16/9' }}>
              <Image
                src={src}
                alt={gallery.title}
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}

      {/* Photo grid */}
      <div className="p-1">
        <PhotoGrid photos={gallery.photos} />
      </div>

      {/* Back to top */}
      <div className="text-center py-10">
        <a href="#" className="text-xs tracking-widest uppercase text-gray-400 hover:text-gray-700 transition-colors">
          ↑ Back to Top
        </a>
      </div>
    </div>
  );
}

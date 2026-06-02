'use client';

import Image from 'next/image';

// Client photo gallery data
const clientPhotos = [
  {
    id: 1,
    src: 'https://astro.aiscalex.in/wp-content/uploads/2025/07/467x535-6-262x300.png',
    alt: 'Client consultation session',
    title: 'Personalized Consultation',
  },
  {
    id: 2,
    src: 'https://astro.aiscalex.in/wp-content/uploads/2025/07/467x535-9-300x275.png',
    alt: 'Healing crystals in use',
    title: 'Crystal Therapy',
  },
  {
    id: 3,
    src: 'https://astro.aiscalex.in/wp-content/uploads/2025/07/467x535-8-300x275.png',
    alt: 'Tarot card reading',
    title: 'Tarot Reading',
  },
  {
    id: 4,
    src: 'https://astro.aiscalex.in/wp-content/uploads/2025/07/467x535-5-262x300.png',
    alt: 'Meditation session',
    title: 'Guided Meditation',
  },
  {
    id: 5,
    src: 'https://astro.aiscalex.in/wp-content/uploads/2025/07/467x535-10-300x275.png',
    alt: 'Palm reading session',
    title: 'Palmistry Session',
  },
  {
    id: 6,
    src: 'https://astro.aiscalex.in/wp-content/uploads/2025/07/467x535-4-262x300.png',
    alt: 'Energy healing session',
    title: 'Energy Healing',
  },
];

export function ClientPhotoGallery() {
  return (
    <section className="py-16 px-4 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          Client Sessions
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {clientPhotos.map((photo) => (
            <div 
              key={photo.id}
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white text-lg font-medium">{photo.title}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

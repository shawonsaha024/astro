'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

// Astrological practices with actual images from public/images
const astroPractices = [
  {
    id: 1,
    title: 'Astrology',
    description: 'Ancient Indian system that analyzes planetary positions and their influence on human life, providing guidance and predictions based on your birth chart.',
    src: '/images/Astrology.png',
    alt: 'Astrology chart with planetary positions and symbols',
  },
  {
    id: 2,
    title: 'Meditation & Mindfulness',
    description: 'Enhance your spiritual journey through guided meditation techniques that promote inner peace, clarity, and self-awareness.',
    src: '/images/Meditation.png',
    alt: 'Peaceful meditation setting with candles and spiritual elements',
  },
  {
    id: 3,
    title: 'Palmistry',
    description: 'Discover your life path and personality traits through the ancient art of palm reading, analyzing the lines and mounts of your hands.',
    src: '/images/Palmistry.png',
    alt: 'Detailed view of a hand with palm lines being analyzed',
  },
  {
    id: 4,
    title: 'Tarot Reading',
    description: 'Unlock insights into your past, present, and future through the symbolic language of tarot cards and intuitive guidance.',
    src: '/images/Tarrot.png',
    alt: 'Mystical tarot cards spread out for a reading',
  },
  {
    id: 5,
    title: 'Numerology',
    description: 'Explore the hidden meanings and influences of numbers in your life, revealing your life path, destiny, and personal traits.',
    src: '/images/Numerology.png',
    alt: 'Mystical numbers and calculations in an ancient book',
  },
  {
    id: 6,
    title: 'Vastu Shastra',
    description: 'Harmonize your living and working spaces with the ancient Indian science of architecture and directional alignments.',
    src: '/images/vastu_purush.png',
    alt: 'Vastu Purush mandala showing the cosmic being and directional alignments',
  },
  {
    id: 7,
    title: 'Yoga',
    description: 'Experience the union of body, mind, and spirit through ancient yogic practices that promote physical strength, mental clarity, and spiritual growth.',
    src: '/images/yoga.png',
    alt: 'Person performing yoga asanas in a peaceful setting',
  },
  {
    id: 8,
    title: 'Crystal Healing',
    description: 'Harness the natural energy of crystals to balance your chakras and promote physical, emotional, and spiritual healing.',
    src: '/images/Crystals.png',
    alt: 'Collection of healing crystals with spiritual energy',
  }
];

export function AstrologyGallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openModal = (index: number) => {
    setSelectedImage(index);
    setCurrentIndex(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? astroPractices.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === astroPractices.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-16 px-4 bg-white dark:bg-gray-900/50" id="gallery">
      <div className="max-w-6xl mx-auto">
        <div className="container mx-auto px-4 py-12">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">Astrological Practices</h2>
          <p className="text-gray-600 dark:text-gray-300 text-center mb-12">Explore various astrological practices and their significance</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {astroPractices.map((practice, index) => (
              <div 
                key={practice.id}
                className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer bg-white dark:bg-gray-800 h-full flex flex-col"
                onClick={() => openModal(index)}
              >
                <div className="relative h-48 sm:h-56">
                  <Image
                    src={practice.src}
                    alt={practice.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{practice.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 flex-1 line-clamp-2">{practice.description}</p>
                  <button 
                    className="mt-3 text-sm text-indigo-600 dark:text-indigo-400 hover:underline self-start"
                    onClick={(e) => {
                      e.stopPropagation();
                      openModal(index);
                    }}
                  >
                    Read more...
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedImage !== null && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <button 
            onClick={closeModal}
            className="absolute top-4 right-4 text-white hover:text-gray-300"
            aria-label="Close gallery"
          >
            <X className="w-8 h-8" />
          </button>
          
          <button 
            onClick={goToPrevious}
            className="absolute left-4 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          
          <div className="relative max-w-4xl w-full max-h-[90vh] flex items-center justify-center">
            <div className="relative w-full max-w-2xl mx-auto">
              <div className="relative h-[60vh] w-full">
                <Image
                  src={astroPractices[currentIndex].src}
                  alt={astroPractices[currentIndex].alt}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-2xl font-bold text-white">{astroPractices[currentIndex].title}</h3>
                <p className="mt-2 text-gray-300 max-w-2xl mx-auto">
                  {astroPractices[currentIndex].description}
                </p>
              </div>
            </div>
          </div>
          
          <button 
            onClick={goToNext}
            className="absolute right-4 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
          
          <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
            {astroPractices.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full ${currentIndex === index ? 'bg-white' : 'bg-white/50'}`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

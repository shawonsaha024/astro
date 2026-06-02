'use client';

import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Using optimized Unsplash image URLs with specific dimensions and WebP format
const astrologyImages = [
  {
    id: 1,
    src: '/images/vastu_purush.png',
    alt: 'Vastu Purush Mandala',
    title: 'Vastu Purush',
    description: 'Harmonize your space with Vastu principles'
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80&fm=webp',
    alt: 'Zodiac wheel with constellations',
    title: 'Zodiac Signs',
    description: 'Discover the secrets of your zodiac sign'
  },
  {
    id: 3,
    src: '/images/Tarrot.png',
    alt: 'Mystical tarot cards spread',
    title: 'Tarot Reading',
    description: 'Gain insights into your future'
  },
  {
    id: 4,
    src: '/images/Crystals.png',
    alt: 'Crystal ball and healing crystals',
    title: 'Divination',
    description: 'Unlock the mysteries of your destiny'
  },
  {
    id: 5,
    src: '/images/Aura.png',
    alt: 'Spiritual energy and aura healing',
    title: 'Energy Healing',
    description: 'Balance your spiritual energy'
  },
  {
    id: 6,
    src: '/images/Astrology.png',
    alt: 'Astrology chart with symbols',
    title: 'Birth Chart',
    description: 'Understand your cosmic blueprint'
  }
];

export function AstrologyCarousel() {
  // Custom arrow components
  const NextArrow = (props: any) => {
    const { className, style, onClick } = props;
    return (
      <div
        className={`${className} !flex items-center justify-center w-10 h-10 bg-white/30 backdrop-blur-sm rounded-full shadow-lg hover:bg-white/50 transition-all duration-300 right-4 z-10`}
        style={{ ...style, right: '15px' }}
        onClick={onClick}
      >
        <ChevronRight className="text-indigo-900 dark:text-white w-6 h-6" />
      </div>
    );
  };

  const PrevArrow = (props: any) => {
    const { className, style, onClick } = props;
    return (
      <div
        className={`${className} !flex items-center justify-center w-10 h-10 bg-white/30 backdrop-blur-sm rounded-full shadow-lg hover:bg-white/50 transition-all duration-300 left-4 z-10`}
        style={{ ...style, left: '15px' }}
        onClick={onClick}
      >
        <ChevronLeft className="text-indigo-900 dark:text-white w-6 h-6" />
      </div>
    );
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    fade: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    dotsClass: 'slick-dots !bottom-[-30px]',
    appendDots: (dots: React.ReactNode) => (
      <div className="mt-4">
        <ul className="!m-0 !p-0 flex justify-center gap-2">{dots}</ul>
      </div>
    ),
    customPaging: (i: number) => (
      <div className="w-2.5 h-2.5 rounded-full bg-gray-300 dark:bg-gray-600 opacity-50 hover:opacity-100 transition-opacity cursor-pointer"></div>
    )
  };

  return (
    <div className="w-full max-w-lg mx-auto rounded-2xl overflow-hidden shadow-2xl relative">
      <Slider {...settings} className="astrology-slider">
        {astrologyImages.map((image) => (
          <div key={image.id} className="relative h-96 md:h-[32rem] rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gray-100 dark:bg-gray-800 animate-pulse"></div>
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover relative z-10"
              loading="lazy"
              onError={(e) => {
                // Fallback to a placeholder if image fails to load
                const target = e.target as HTMLImageElement;
                target.onerror = null;
                target.src = `https://placehold.co/800x1000/1e40af/ffffff?text=${encodeURIComponent(image.title)}`;
              }}
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-12 z-20">
              <h3 className="text-2xl font-bold text-white mb-1">{image.title}</h3>
              <p className="text-gray-200">{image.description}</p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}

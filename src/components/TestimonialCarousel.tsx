'use client';

import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const testimonials = [
  {
    id: 1,
    content: 'The spiritual guidance I received was life-changing. Highly recommended!',
    author: 'Priya S.',
    role: 'Client'
  },
  {
    id: 2,
    content: 'Amazing insights and accurate predictions. Helped me make important life decisions.',
    author: 'Rahul M.',
    role: 'Client'
  },
  {
    id: 3,
    content: 'The energy healing session was incredibly powerful. I felt the difference immediately.',
    author: 'Ananya K.',
    role: 'Client'
  }
];

export function TestimonialCarousel() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    arrows: false,
    dotsClass: 'slick-dots !bottom-[-30px]',
    appendDots: (dots: React.ReactNode) => (
      <div className="mt-6">
        <ul className="!m-0 !p-0">{dots}</ul>
      </div>
    ),
    customPaging: () => (
      <div className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600 mx-1 transition-all duration-300"></div>
    )
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <Slider {...settings} className="testimonial-slider">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="px-4 py-8">
            <div className="bg-white/80 dark:bg-gray-800/80 rounded-2xl p-8 shadow-lg h-full">
              <div className="text-amber-400 text-4xl mb-4">"</div>
              <p className="text-gray-700 dark:text-gray-200 text-lg mb-6">
                {testimonial.content}
              </p>
              <div className="text-right">
                <p className="font-semibold text-indigo-700 dark:text-indigo-300">
                  {testimonial.author}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {testimonial.role}
                </p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}

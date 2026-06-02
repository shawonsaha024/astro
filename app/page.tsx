import Image from "next/image";
import { AstrologyCarousel } from "@/components/AstrologyCarousel";
import { services } from "@/lib/services";
import { MeditationSession } from "@/components/MeditationSession";
import { AstrologyGallery } from "@/components/AstrologyGallery";

export default function Home() {
  return (
    <div className="font-sans bg-gradient-to-b from-white to-blue-50 dark:from-gray-900 dark:to-gray-950">
      {/* Hero Section */}
      <section className="flex-1 py-12 md:py-20 px-4 bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 dark:from-indigo-900/80 dark:via-purple-900/80 dark:to-pink-900/80">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Text Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 text-indigo-900 dark:text-white leading-tight">
              Discover Your <span className="text-indigo-600 dark:text-indigo-300">Spiritual Path</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl mb-8 text-gray-700 dark:text-gray-200 max-w-2xl mx-auto lg:mx-0">
              Unlock the mysteries of your life with ancient wisdom and holistic healing practices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#services"
                className="inline-flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
              >
                Explore Our Services
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-transparent border-2 border-indigo-600 text-indigo-600 dark:text-indigo-300 dark:border-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/50 px-8 py-4 rounded-full font-semibold transition-all duration-200"
              >
                Book a Session
              </a>
            </div>

            {/* Astrology Carousel for mobile */}
            <div className="mt-12 lg:hidden">
              <h3 className="text-lg font-semibold text-indigo-800 dark:text-indigo-200 mb-4 text-center">Discover Your Cosmic Journey</h3>
              <AstrologyCarousel />
            </div>
          </div>

          {/* Right Side - Astrology Carousel (Desktop only) */}
          <div className="hidden lg:block">
            <AstrologyCarousel />
          </div>
        </div>
      </section>

      {/* About Teaser Section */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2 relative">
            <div className="aspect-square relative rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-all duration-500">
              <Image
                src="/images/Shawon.png"
                alt="Dr. Shawon Saha"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-indigo-900 dark:text-indigo-100">Meet Dr. Shawon Saha</h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
              With deep expertise in Astrology, Palmistry, and Energy Vastu, Dr. Shawon Saha guides individuals on a transformative journey of self-discovery and healing.
            </p>
            <a
              href="/about"
              className="inline-flex items-center text-indigo-600 dark:text-indigo-400 font-bold hover:text-indigo-700 dark:hover:text-indigo-300 group"
            >
              Read Full Bio
              <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Meditation Session Section */}
      <MeditationSession />

      {/* Services Section */}
      <section className="py-16 px-4 bg-white dark:bg-gray-900/50" id="services">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-indigo-800 dark:text-indigo-100 text-center">Our Services</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.id} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-600">
                <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">{service.icon}</span>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white text-center">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Astrology Gallery */}
      <AstrologyGallery />

      {/* Contact Teaser Section */}
      <section className="py-24 px-4 bg-indigo-900 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('/images/pattern.png')]"></div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Begin Your Journey Today</h2>
          <p className="text-xl text-indigo-100 mb-10">
            Ready to explore the mysteries of your life? Reach out to us for a personalized consultation.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-white text-indigo-900 hover:bg-gray-100 px-10 py-4 rounded-full font-bold shadow-2xl transition-all duration-200 hover:-translate-y-1"
          >
            Contact Us Now
          </a>
        </div>
      </section>
    </div>
  );
}

import { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Clock, Gift, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Book a Session | Shadhana Occult World',
  description: 'Book your personalized astrology, palmistry, or spiritual healing session at our locations. Expert consultation with Dr. Shawon Saha.',
  keywords: ['book session', 'astrology booking', 'palmistry appointment', 'spiritual consultation', 'Siliguri'],
  openGraph: {
    title: 'Book a Session | Shadhana Occult World',
    description: 'Book your personalized consultation at our locations.',
    type: 'website',
  },
};

const locations = [
  {
    id: 'siliguri',
    name: 'Siliguri',
    address: 'Beauty Residency, Bidhan Road',
    addressLine2: 'Opp. Auto Stand',
    city: 'Siliguri – 734001',
    state: 'West Bengal',
    available: true,
    hours: 'Saturday & Sunday: 10 AM - 3 PM, 4 PM - 8 PM',
    offer: 'First 10 Visits Free',
  },
  // Add more locations here in the future
];

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 dark:from-gray-900 dark:to-gray-950">
      {/* Hero Section */}
      <section className="py-12 md:py-16 px-4 bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 dark:from-indigo-900/80 dark:via-purple-900/80 dark:to-pink-900/80">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-indigo-900 dark:text-white">
            Book Your Session
          </h1>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-200 mb-6 max-w-3xl mx-auto">
            Choose your preferred location and book a personalized consultation with Dr. Shawon Saha. 
            Experience expert astrology, palmistry, vastu, and spiritual healing services.
          </p>
        </div>
      </section>

      {/* Locations Section */}
      <section className="py-12 md:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Our Locations
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {locations.map((location) => (
              <div
                key={location.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                {/* Location Header */}
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-6 h-6" />
                    <h3 className="text-2xl font-bold">{location.name}</h3>
                  </div>
                  {location.offer && (
                    <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-3 py-1 rounded-full text-sm">
                      <Gift className="w-4 h-4" />
                      {location.offer}
                    </div>
                  )}
                </div>

                {/* Location Details */}
                <div className="p-6">
                  {/* Address */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Address:</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      {location.address}<br />
                      {location.addressLine2}<br />
                      {location.city}<br />
                      {location.state}
                    </p>
                  </div>

                  {/* Hours */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                      <h4 className="font-semibold text-gray-900 dark:text-white">Visiting Hours:</h4>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      {location.hours}
                    </p>
                  </div>

                  {/* Book Button */}
                  {location.available ? (
                    <Link
                      href={`/booking/${location.id}`}
                      className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
                    >
                      Book at {location.name}
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  ) : (
                    <button
                      disabled
                      className="w-full bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 font-semibold py-3 px-6 rounded-lg cursor-not-allowed"
                    >
                      Coming Soon
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Add More Locations Message */}
          <div className="mt-12 text-center">
            <div className="inline-block bg-indigo-50 dark:bg-indigo-900/30 rounded-lg p-6">
              <p className="text-gray-700 dark:text-gray-300 mb-2">
                📍 More locations coming soon!
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                We're expanding to serve you better. Stay tuned for updates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Available */}
      <section className="py-12 px-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
            Services Available
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🔮', name: 'Astrology' },
              { icon: '🖐️', name: 'Palmistry' },
              { icon: '🏠', name: 'Vastu Consultation' },
              { icon: '🃏', name: 'Tarot Reading' },
              { icon: '💫', name: 'Energy Healing' },
              { icon: '🧘', name: 'Meditation Coaching' },
              { icon: '🔢', name: 'Numerology' },
              { icon: '✨', name: 'Spiritual Guidance' },
            ].map((service) => (
              <div
                key={service.name}
                className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-2">{service.icon}</div>
                <p className="font-semibold text-gray-900 dark:text-white">{service.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 px-4 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Begin Your Journey?</h2>
          <p className="text-lg mb-6 opacity-90">
            Book your consultation today and discover the insights that await you!
          </p>
          <p className="text-sm opacity-75">
            Questions? Call us at <a href="tel:+919609036525" className="underline hover:opacity-100">+91 96090 36525</a>
          </p>
        </div>
      </section>
    </div>
  );
}

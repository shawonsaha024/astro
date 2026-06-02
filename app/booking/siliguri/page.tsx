import { Metadata } from 'next';
import { PalmReadingForm } from '@/components/PalmReadingForm';
import { Clock, Gift, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Book Session in Siliguri | Shadhana Occult World',
  description: 'Book your personalized astrology, palmistry, or spiritual healing session in Siliguri. Expert consultation with Dr. Shawon Saha.',
  keywords: ['book session Siliguri', 'astrology booking', 'palmistry appointment', 'Siliguri consultation'],
  openGraph: {
    title: 'Book Session in Siliguri | Shadhana Occult World',
    description: 'Book your personalized consultation in Siliguri.',
    type: 'website',
  },
};

export default function SiliguriBookingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 dark:from-gray-900 dark:to-gray-950">
      {/* Hero Section */}
      <section className="py-14 md:py-20 px-4 bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 dark:from-indigo-900/80 dark:via-purple-900/80 dark:to-pink-900/80">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-indigo-900 dark:text-white">
            Book Your Session in Siliguri
          </h1>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-200 mb-10">
            Experience personalized astrology, palmistry, and spiritual healing services with Dr. Shawon Saha.
          </p>

          {/* Location Highlights */}
          <style>{`
            @keyframes popIn {
              0% { opacity: 0; transform: scale(0.85) translateY(40px); }
              60% { opacity: 1; transform: scale(1.05) translateY(-8px); }
              100% { opacity: 1; transform: scale(1) translateY(0); }
            }
            .animate-pop {
              animation: popIn 0.7s cubic-bezier(.4,2,.3,1) both;
            }
            @keyframes pulseGlow {
              0%, 100% { box-shadow: 0 0 0 0 rgba(253, 224, 71, 0.7); }
              50% { box-shadow: 0 0 0 8px rgba(253, 224, 71, 0.3); }
            }
            .animate-glow {
              animation: pulseGlow 1.5s infinite;
            }
          `}</style>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            {/* Free Visits */}
            <div className="relative bg-gradient-to-br from-indigo-50 to-white dark:from-indigo-900/40 dark:to-gray-800 border-2 border-indigo-400 dark:border-indigo-500 rounded-2xl p-7 shadow-xl flex flex-col items-center min-h-[180px] hover:-translate-y-1 hover:shadow-2xl transition-transform animate-pop" style={{ animationDelay: '0.05s' }}>
              <Gift className="w-12 h-12 text-indigo-500 dark:text-indigo-300 mb-3 animate-pop" style={{ animationDelay: '0.15s' }} />
              <h3 className="font-bold text-lg md:text-xl text-indigo-800 dark:text-indigo-100 mb-2 tracking-wide animate-pop" style={{ animationDelay: '0.22s' }}>
                First 10 Visits <span className="inline-block bg-yellow-300 text-yellow-900 rounded-full px-2 py-0.5 text-xs font-semibold ml-2 align-middle animate-glow">FREE</span>
              </h3>
              <p className="text-base text-gray-700 dark:text-gray-300 font-medium animate-pop" style={{ animationDelay: '0.28s' }}>
                Get your first 10 visits absolutely free!
              </p>
            </div>

            {/* Hours */}
            <div className="relative bg-gradient-to-br from-purple-50 to-white dark:from-purple-900/40 dark:to-gray-800 border-2 border-purple-400 dark:border-purple-500 rounded-2xl p-7 shadow-xl flex flex-col items-center min-h-[180px] hover:-translate-y-1 hover:shadow-2xl transition-transform animate-pop" style={{ animationDelay: '0.18s' }}>
              <Clock className="w-12 h-12 text-purple-500 dark:text-purple-300 mb-3 animate-pop" style={{ animationDelay: '0.25s' }} />
              <h3 className="font-bold text-lg md:text-xl text-purple-800 dark:text-purple-100 mb-2 tracking-wide animate-pop" style={{ animationDelay: '0.32s' }}>
                Visiting Hours
              </h3>
              <p className="text-base text-gray-700 dark:text-gray-300 font-medium animate-pop" style={{ animationDelay: '0.36s' }}>
                Saturday & Sunday<br />
                <span className="font-semibold">10:00 AM - 3:00 PM</span><br />
                <span className="font-semibold">4:00 PM - 8:00 PM</span>
              </p>
            </div>

            {/* Location */}
            <div className="relative bg-gradient-to-br from-pink-50 to-white dark:from-pink-900/40 dark:to-gray-800 border-2 border-pink-400 dark:border-pink-500 rounded-2xl p-7 shadow-xl flex flex-col items-center min-h-[180px] hover:-translate-y-1 hover:shadow-2xl transition-transform animate-pop" style={{ animationDelay: '0.31s' }}>
              <MapPin className="w-12 h-12 text-pink-500 dark:text-pink-300 mb-3 animate-pop" style={{ animationDelay: '0.38s' }} />
              <h3 className="font-bold text-lg md:text-xl text-pink-800 dark:text-pink-100 mb-2 tracking-wide animate-pop" style={{ animationDelay: '0.45s' }}>
                Location
              </h3>
              <p className="text-base text-gray-700 dark:text-gray-300 font-medium animate-pop" style={{ animationDelay: '0.49s' }}>
                <span className="font-semibold">Beauty Residency</span><br />
                Bidhan Road<br />
                Opp. Auto Stand<br />
                <span className="font-semibold">Siliguri – 734001</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12 md:py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Submit Your Booking Details
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Please fill in all the required information below. Your birth details and palm photo are essential for an accurate reading.
              </p>
            </div>

            <PalmReadingForm />
          </div>

          {/* Information Section */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-indigo-50 dark:bg-indigo-900/30 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-indigo-900 dark:text-indigo-100 mb-4">
                📸 Photo Guidelines
              </h3>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>✓ Clear, well-lit photo of your palm</li>
                <li>✓ Male: Right hand palm</li>
                <li>✓ Female: Left hand palm</li>
                <li>✓ Show all lines clearly</li>
                <li>✓ JPG, PNG, or WebP format</li>
                <li>✓ Maximum file size: 5MB</li>
              </ul>
            </div>

            <div className="bg-purple-50 dark:bg-purple-900/30 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-purple-900 dark:text-purple-100 mb-4">
                ⏰ What to Expect
              </h3>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>✓ Detailed palm analysis</li>
                <li>✓ Life path insights</li>
                <li>✓ Career guidance</li>
                <li>✓ Relationship predictions</li>
                <li>✓ Health indicators</li>
                <li>✓ Personalized recommendations</li>
              </ul>
            </div>
          </div>

          {/* Important Notes */}
          <div className="mt-8 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6">
            <h3 className="font-semibold text-yellow-900 dark:text-yellow-100 mb-3">
              ℹ️ Important Information
            </h3>
            <ul className="space-y-2 text-sm text-yellow-800 dark:text-yellow-200">
              <li>• Accurate birth time is crucial for precise analysis</li>
              <li>• Please provide birth details in 24-hour format (HH:MM)</li>
              <li>• Ensure your palm photo is clear and shows all major lines</li>
              <li>• We'll contact you within 24 hours to schedule your session</li>
              <li>• First 10 visits are completely free - no hidden charges!</li>
              <li>• Location: Beauty Residency, Bidhan Road, Opp. Auto Stand, Siliguri – 734001</li>
            </ul>
          </div>

          {/* Services Available at Siliguri */}
          <div className="mt-8 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-center">
              Services Available at Siliguri Location
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: '🔮', name: 'Astrology' },
                { icon: '🖐️', name: 'Palmistry' },
                { icon: '🏠', name: 'Vastu' },
                { icon: '🃏', name: 'Tarot' },
                { icon: '💫', name: 'Energy Healing' },
                { icon: '🧘', name: 'Meditation' },
                { icon: '🔢', name: 'Numerology' },
                { icon: '✨', name: 'Spiritual Guidance' },
              ].map((service) => (
                <div key={service.name} className="text-center">
                  <div className="text-3xl mb-1">{service.icon}</div>
                  <p className="text-xs text-gray-700 dark:text-gray-300">{service.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 px-4 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Discover Your Destiny?</h2>
          <p className="text-lg mb-6 opacity-90">
            Submit your booking request today and unlock the secrets of your future!
          </p>
          <p className="text-sm opacity-75">
            Questions? Contact us at <a href="tel:+919609036525" className="underline hover:opacity-100">+91 96090 36525</a> or visit us at Beauty Residency, Bidhan Road, Siliguri
          </p>
        </div>
      </section>
    </div>
  );
}

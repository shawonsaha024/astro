'use client';

import { useState } from 'react';
import { FaWhatsapp } from "react-icons/fa";
import BookingModal from '@/components/BookingModal';

type Service = {
  id: string;
  title: string;
  price: string;
  duration?: string;
  description?: string;
  icon: string;
};

type ServiceCategory = {
  id: string;
  title: string;
  icon: string;
  services: Service[];
};

const pricingData: ServiceCategory[] = [
  {
    id: 'astrology',
    title: '🔮 Astrology Consultations',
    icon: '🔮',
    services: [
      { id: 'astro1', title: 'Online Consultation', price: '₹1500', duration: '45 minutes', icon: '✨' },
      { id: 'astro2', title: 'Kundali Milan (for Marriage)', price: '₹2500', icon: '💑' },
      { id: 'astro3', title: 'Career Consultation', price: '₹5000', icon: '💼' },
      { id: 'astro4', title: 'Education Consultation', price: '₹2500', icon: '🎓' },
      { id: 'astro5', title: 'Business Consultation', price: '₹5000', icon: '🏢' },
      { id: 'astro6', title: 'Baby Name Selection', price: '₹2500', icon: '👶' },
      { id: 'astro7', title: 'Business Name Selection', price: '₹2500', icon: '🏬' },
    ],
  },
  {
    id: 'vastu',
    title: '🧭 Vastu Consultations',
    icon: '🧭',
    services: [
      { id: 'vastu1', title: 'Home Vastu Visit', price: '₹21,000', icon: '🏠' },
      { id: 'vastu2', title: 'Plot Vastu Visit', price: '₹21,000', icon: '📐' },
      { id: 'vastu3', title: 'Business Place Vastu Visit', price: '₹35,000', icon: '🏪' },
      { id: 'vastu4', title: 'Office Vastu Visit', price: '₹35,000', icon: '🏢' },
      { id: 'vastu5', title: 'Industrial Vastu Visit', price: '₹1,20,000', icon: '🏭' },
    ],
  },
  {
    id: 'palmistry',
    title: '✋ Palmistry',
    icon: '✋',
    services: [
      { id: 'palm1', title: 'Palm Reading Session', price: '₹1200', icon: '🖐️' },
    ],
  },
  {
    id: 'meditation',
    title: '🧘 Meditation & Healing Programs',
    icon: '🧘',
    services: [
      { 
        id: 'med1', 
        title: 'Daily Morning Meditation - Monthly Subscription', 
        price: '₹100', 
        duration: 'per month', 
        description: 'Join our peaceful morning meditation sessions Monday to Friday, 8:00 AM - 9:00 AM. Includes guided meditation, breathing exercises, and mindfulness practices.',
        icon: '🌅' 
      },
      { id: 'med2', title: 'Past Life Regression', price: '₹7,000', duration: 'One-month course (4 sessions)', icon: '⏳' },
      { id: 'med3', title: '7 Chakra Meditation Program', price: '₹12,000', duration: '7-week program (1 class/week)', icon: '🌀' },
    ],
  },
];

export default function PricingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const handlePayNow = (service: Service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const handleBookViaWhatsApp = (service: string) => {
    const whatsappNumber = '917384523907';
    const message = `Hello, I would like to book a ${service} session.`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="max-w-6xl mx-auto w-full py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-indigo-800 dark:text-indigo-100 mb-4">
            Consultation & Healing Services Pricing
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Choose the perfect service to guide you on your spiritual journey. All sessions are personalized to your needs.
          </p>
        </div>

        <div className="space-y-16">
          {pricingData.map((category) => (
            <section key={category.id} id={category.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden scroll-mt-20">
              <div className="px-6 py-4 bg-indigo-100 dark:bg-indigo-900">
                <h2 className="text-2xl font-bold text-indigo-800 dark:text-indigo-100">
                  {category.icon} {category.title}
                </h2>
              </div>
              <div className="p-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.services.map((service) => (
                    <div 
                      key={service.id}
                      className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-md transition-shadow duration-300"
                    >
                      <div className="flex items-center mb-4">
                        <span className="text-2xl mr-3">{service.icon}</span>
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                          {service.title}
                        </h3>
                      </div>
                      
                      <div className="mb-4">
                        <span className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                          {service.price}
                        </span>
                        {service.duration && (
                          <span className="text-gray-600 dark:text-gray-400 text-sm ml-2">
                            {service.duration}
                          </span>
                        )}
                      </div>
                      
                      {service.description && (
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                          {service.description}
                        </p>
                      )}
                      
                      <div className="space-y-2">
                        <button
                          onClick={() => handlePayNow(service)}
                          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center"
                        >
                          💳 Pay Now with PayPal
                        </button>
                        <button
                          onClick={() => handleBookViaWhatsApp(service.title)}
                          className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center"
                        >
                          <FaWhatsapp className="mr-2" />
                          Book via WhatsApp
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* Booking Modal */}
        <BookingModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          service={selectedService}
        />

        <div className="mt-16 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-indigo-800 dark:text-indigo-100 mb-4">
            Not sure which service is right for you?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            Contact us for a free consultation to determine the best approach for your spiritual journey.
          </p>
          <a
            href="https://wa.me/917384523907"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-300"
          >
            <FaWhatsapp className="mr-2" />
            Chat on WhatsApp
          </a>
          </div>
        </div>
    </div>
  );
}

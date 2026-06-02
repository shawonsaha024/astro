import React from 'react';
import { services } from '@/lib/services';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Our Services',
    description: 'Explore our comprehensive range of spiritual services including Palmistry, Astrology, Energy Healing, Vastu Consultation, and more.',
};

export default function ServicesPage() {
    return (
        <div className="min-h-screen font-sans bg-gradient-to-b from-white to-blue-50 dark:from-gray-900 dark:to-gray-950 pt-20 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-indigo-900 dark:text-white mb-6">
                        Our <span className="text-indigo-600 dark:text-indigo-400">Services</span>
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                        We offer a holistic approach to life through various ancient and modern sciences.
                        Discover the perfect service to guide your spiritual journey and unlock your true potential.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service) => (
                        <div
                            key={service.id}
                            className="group flex flex-col bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="p-8 flex-grow flex flex-col items-center text-center">
                                <div className="w-20 h-20 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <span className="text-4xl">{service.icon}</span>
                                </div>
                                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                                    {service.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                            <div className="p-6 bg-gray-50 dark:bg-gray-700/50 border-t border-gray-100 dark:border-gray-700 text-center">
                                <a
                                    href="/#contact"
                                    className="inline-flex items-center justify-center w-full px-6 py-3 text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors duration-200"
                                >
                                    Book Appointment
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="mt-20 text-center bg-indigo-900 dark:bg-indigo-950 rounded-3xl p-12 relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('/images/pattern.png')]"></div>
                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold text-white mb-6">Need Guidance on Which Service is Right for You?</h2>
                        <p className="text-indigo-200 text-lg mb-8 max-w-2xl mx-auto">
                            Contact us for a preliminary discussion to understand your needs and recommend the best path forward.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="tel:+917384523907"
                                className="inline-flex items-center justify-center bg-white text-indigo-900 hover:bg-indigo-50 px-8 py-3 rounded-full font-bold transition-all duration-200"
                            >
                                Call Now
                            </a>
                            <a
                                href="https://wa.me/917384523907"
                                className="inline-flex items-center justify-center bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full font-bold transition-all duration-200"
                            >
                                WhatsApp Us
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

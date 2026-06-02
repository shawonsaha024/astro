import React from 'react';
import Image from 'next/image';
import { ClientPhotoGallery } from '@/components/ClientPhotoGallery';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About Us - Dr. Shawon Saha',
    description: 'Learn about Dr. Shawon Saha, a renowned Astrologer, Palmist, and Energy Healer dedicated to guiding you on your spiritual journey.',
};

export default function AboutPage() {
    return (
        <div className="min-h-screen font-sans bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">

            {/* Hero / Intro Section */}
            <section className="relative py-20 px-4 bg-indigo-50 dark:bg-indigo-950/30 overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">

                    {/* Image */}
                    <div className="w-full md:w-1/3 lg:w-1/4 flex justify-center">
                        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl">
                            <Image
                                src="/images/Shawon.png"
                                alt="Dr. Shawon Saha"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>

                    {/* Content */}
                    <div className="w-full md:w-2/3 lg:w-3/4 text-center md:text-left">
                        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-indigo-900 dark:text-indigo-100">
                            About <span className="text-indigo-600 dark:text-indigo-400">Dr. Shawon Saha</span>
                        </h1>

                        {/* Expertise Badges */}
                        <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-6">
                            {[
                                "Doctorate in Astrology", "Astrologer", "Palmist", "Energy Vastu Consultant",
                                "Meditational Life Coach", "Tarot Reader",
                                "Energy Healer", "Energy Specialist"
                            ].map((title, idx) => (
                                <span key={idx} className="px-4 py-1.5 bg-white dark:bg-gray-800 border border-indigo-100 dark:border-indigo-900 text-indigo-800 dark:text-indigo-200 text-sm font-medium rounded-full shadow-sm">
                                    {title}
                                </span>
                            ))}
                        </div>

                        <div className="space-y-6 text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                            <p>
                                At <strong>Shadhana Occult World</strong>, I welcome you on a transformative journey of self-discovery,
                                healing, and spiritual awakening. My practice blends the timeless wisdom of ancient traditions with
                                modern metaphysical techniques to help you uncover clarity, balance, and direction in life.
                            </p>
                            <p>
                                With deep experience across multiple disciplines—including <strong>astrology</strong>, <strong>palmistry</strong>,
                                <strong> energy healing</strong>, <strong>vastu consultation</strong>, and <strong>tarot</strong>—I offer personalized guidance
                                that aligns with your unique spiritual path.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission / Vastu Section */}
            <section className="py-16 px-4 max-w-4xl mx-auto">
                <div className="bg-indigo-900 text-white rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold mb-6">Our Approach to Vastu Shastra</h2>
                        <p className="text-indigo-100 text-lg leading-relaxed mb-6">
                            I place special emphasis on <strong>Vastu Shastra</strong>, the ancient Indian science of architecture and energy flow.
                            My consultations focus on aligning your physical spaces with natural forces to promote harmony,
                            abundance, and spiritual well-being.
                        </p>
                        <p className="text-indigo-100 text-lg leading-relaxed">
                            Whether you're designing a new space or correcting imbalances in an existing one,
                            I approach each vastu case with deep intuition, precision, and care.
                            My goal is to create environments that support your growth and happiness.
                        </p>
                    </div>
                    {/* Decorative background circle */}
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-700 rounded-full opacity-50 blur-3xl"></div>
                    <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-600 rounded-full opacity-50 blur-3xl"></div>
                </div>
            </section>

            {/* Philosophy / Statement */}
            <section className="py-16 px-4 text-center max-w-3xl mx-auto">
                <svg className="w-12 h-12 mx-auto mb-6 text-indigo-400 opacity-50" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21L14.017 18C14.017 16.8954 13.1216 16 12.017 16H11.983C10.8784 16 9.98295 16.8954 9.98295 18L9.98295 21H2V11H6.017C6.9658 11 7.75545 11.6669 7.94729 12.5576L8.14013 13.453C8.43127 14.8038 9.61793 15.7727 11 15.7727C12.3821 15.7727 13.5687 14.8038 13.8599 13.453L14.0527 12.5576C14.2446 11.6669 15.0342 11 15.983 11H20V21H14.017ZM12 3C15.866 3 19 6.13401 19 10H5C5 6.13401 8.13401 3 12 3Z" />
                </svg>
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">
                    "Whether you're seeking insight, emotional peace, or energetic alignment, I’m here to support your journey with intuition, empathy, and purpose."
                </h2>
                <p className="text-xl text-indigo-600 dark:text-indigo-400 font-medium">– Dr. Shawon Saha</p>
            </section>

            {/* Gallery Section */}
            <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
                <div className="px-4">
                    <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">Moments & Clients</h2>
                    <ClientPhotoGallery />
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-4 text-center">
                <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Life?</h2>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                        href="/contact"
                        className="inline-flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-full font-bold transition-all duration-200 shadow-lg hover:shadow-indigo-500/30"
                    >
                        Contact Us
                    </a>
                    <a
                        href="/services"
                        className="inline-flex items-center justify-center bg-white border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 dark:bg-transparent dark:text-indigo-300 dark:border-indigo-400 dark:hover:bg-indigo-900/30 px-8 py-3 rounded-full font-bold transition-all duration-200"
                    >
                        View Services
                    </a>
                </div>
            </section>
        </div>
    );
}

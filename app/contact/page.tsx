import React from 'react';
import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
    title: 'Contact Us - Shadhana Occult World',
    description: 'Get in touch with Shadhana Occult World for appointments, inquiries, and consultations. Call or WhatsApp us today.',
};

export default function ContactPage() {
    return (
        <div className="min-h-screen font-sans bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100">

            {/* Header */}
            <div className="bg-indigo-900 text-white py-16 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Contact Us</h1>
                    <p className="text-xl text-indigo-200 max-w-2xl mx-auto">
                        We are here to help you. Reach out to us for consultations, appointments, or any queries you may have.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-16">
                <div className="grid md:grid-cols-2 gap-12">

                    {/* Contact Information */}
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Get in Touch</h2>
                            <p className="text-gray-600 dark:text-gray-300 text-lg mb-8">
                                Ready to explore the mysteries of your life? Connect with us directly through the following channels.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {/* Phone */}
                            <div className="flex items-start gap-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center flex-shrink-0 text-2xl">
                                    📞
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold mb-1">Phone</h3>
                                    <p className="text-gray-600 dark:text-gray-300 mb-2">Speak directly with our team</p>
                                    <a href="tel:+917384523907" className="text-xl font-bold text-indigo-600 dark:text-indigo-400 hover:underline">
                                        +91 73845 23907
                                    </a>
                                </div>
                            </div>

                            {/* WhatsApp */}
                            <div className="flex items-start gap-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center flex-shrink-0 text-2xl">
                                    💬
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold mb-1">WhatsApp</h3>
                                    <p className="text-gray-600 dark:text-gray-300 mb-2">Chat with us instantly</p>
                                    <a
                                        href="https://wa.me/917384523907"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-xl font-bold text-green-600 dark:text-green-400 hover:underline"
                                    >
                                        +91 73845 23907
                                    </a>
                                </div>
                            </div>

                            {/* Location */}
                            <div className="flex items-start gap-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center flex-shrink-0 text-2xl">
                                    📍
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold mb-1">Location</h3>
                                    <p className="text-gray-600 dark:text-gray-300 text-lg">
                                        Rishi Bankim Chandra Municipal Market,<br />
                                        B.G. Road, P.O.- Mokdumpur,<br />
                                        P.S.- English Bazar, Dist.- Malda,<br />
                                        West Bengal, PIN- 732103, India
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Simple Form / Illustration Side */}
                    <ContactForm />
                </div>
            </div>

        </div>
    );
}

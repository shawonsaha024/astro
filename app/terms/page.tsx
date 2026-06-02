import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Terms and Conditions | Shadhana Occult World',
    description: 'Terms and conditions for using the services of Shadhana Occult World - Astrology, Vastu, Tarot, and Spiritual Healing services.',
};

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Header */}
                <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        Terms and Conditions
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Last Updated: December 2, 2025
                    </p>
                </div>

                {/* Content */}
                <div className="prose prose-lg dark:prose-invert max-w-none">
                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">1. Introduction</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            Welcome to Shadhana Occult World. By accessing or using our website and services, you agree to be bound by these Terms and Conditions. Please read them carefully before using our services.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">2. Services Offered</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            Shadhana Occult World provides the following services:
                        </p>
                        <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                            <li>Astrology consultations and horoscope readings</li>
                            <li>Vastu Shastra consultation for homes and businesses</li>
                            <li>Tarot card readings</li>
                            <li>Spiritual healing and meditation guidance</li>
                            <li>Gemstone recommendations</li>
                        </ul>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">3. Nature of Services</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            Our services are for <strong>guidance and entertainment purposes only</strong>. The information provided should not be considered as:
                        </p>
                        <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                            <li>Professional medical, legal, or financial advice</li>
                            <li>Guaranteed predictions or outcomes</li>
                            <li>Substitute for professional consultation in regulated fields</li>
                        </ul>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            Results may vary from person to person. We encourage you to use your own judgment and seek professional advice where appropriate.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">4. Booking and Payment</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            <strong>4.1 Booking:</strong> You may book our services through our website, phone, or WhatsApp. All bookings are subject to availability.
                        </p>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            <strong>4.2 Payment:</strong> Payment is required at the time of booking. We accept payments via PayPal and other methods specified on our website.
                        </p>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            <strong>4.3 Pricing:</strong> All prices are listed in USD and are subject to change without prior notice. The price at the time of booking will apply.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">5. Cancellation and Refund Policy</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            <strong>5.1 Cancellation by Client:</strong> You may cancel your appointment up to 24 hours before the scheduled time for a full refund. Cancellations made less than 24 hours in advance will not be eligible for a refund.
                        </p>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            <strong>5.2 Cancellation by Us:</strong> If we need to cancel or reschedule your appointment, we will notify you as soon as possible and offer a full refund or alternative scheduling.
                        </p>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            <strong>5.3 No-Shows:</strong> If you fail to attend your scheduled appointment without prior notice, no refund will be provided.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">6. Confidentiality</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            All information shared during consultations will be kept strictly confidential. We will not disclose your personal information or consultation details to third parties without your explicit consent, except as required by law.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">7. Intellectual Property</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            All content on this website, including text, graphics, logos, images, and software, is the property of Shadhana Occult World and is protected by copyright and intellectual property laws. You may not reproduce, distribute, or use any content without our written permission.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">8. Limitation of Liability</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            Shadhana Occult World and its practitioners shall not be liable for any direct, indirect, incidental, or consequential damages arising from:
                        </p>
                        <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                            <li>Use of our services or reliance on information provided</li>
                            <li>Decisions made based on our guidance</li>
                            <li>Technical issues or website downtime</li>
                            <li>Loss of data or unauthorized access</li>
                        </ul>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">9. User Conduct</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            You agree to:
                        </p>
                        <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                            <li>Provide accurate and truthful information</li>
                            <li>Treat our practitioners with respect and courtesy</li>
                            <li>Not use our services for illegal purposes</li>
                            <li>Not share your access credentials with others</li>
                        </ul>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">10. Changes to Terms</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            We reserve the right to modify these Terms and Conditions at any time. Changes will be effective immediately upon posting on this page. Your continued use of our services after changes are posted constitutes acceptance of the modified terms.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">11. Governing Law</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            These Terms and Conditions are governed by the laws of India. Any disputes arising from these terms will be subject to the exclusive jurisdiction of the courts in Malda, West Bengal, India.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">12. Contact Information</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            If you have any questions about these Terms and Conditions, please contact us:
                        </p>
                        <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                            <p className="text-gray-700 dark:text-gray-300 mb-2">
                                <strong>Shadhana Occult World</strong>
                            </p>
                            <p className="text-gray-700 dark:text-gray-300 mb-2">
                                Phone: <a href="tel:+917384523907" className="text-indigo-600 hover:text-indigo-800 dark:text-indigo-400">+91 73845 23907</a>
                            </p>
                            <p className="text-gray-700 dark:text-gray-300 mb-2">
                                WhatsApp: <a href="https://wa.me/917384523907" className="text-indigo-600 hover:text-indigo-800 dark:text-indigo-400">Message Us</a>
                            </p>
                            <p className="text-gray-700 dark:text-gray-300">
                                Location: Malda, West Bengal, India
                            </p>
                        </div>
                    </section>

                    <div className="mt-12 p-6 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-200 dark:border-indigo-800">
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                            By using our services, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

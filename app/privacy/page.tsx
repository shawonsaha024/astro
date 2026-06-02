import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Privacy Policy | Shadhana Occult World',
    description: 'Privacy policy for Shadhana Occult World - How we collect, use, and protect your personal information.',
};

export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Header */}
                <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        Privacy Policy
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
                            At Shadhana Occult World, we are committed to protecting your privacy and personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">2. Information We Collect</h2>

                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 mt-6">2.1 Personal Information</h3>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            We may collect personal information that you voluntarily provide to us, including:
                        </p>
                        <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                            <li>Name and contact information (email, phone number)</li>
                            <li>Date, time, and place of birth (for astrology services)</li>
                            <li>Address and location details (for Vastu consultations)</li>
                            <li>Payment information (processed securely through PayPal)</li>
                            <li>Communication preferences</li>
                        </ul>

                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 mt-6">2.2 Automatically Collected Information</h3>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            When you visit our website, we may automatically collect:
                        </p>
                        <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                            <li>IP address and browser information</li>
                            <li>Device type and operating system</li>
                            <li>Pages visited and time spent on our site</li>
                            <li>Referring website addresses</li>
                            <li>Cookies and similar tracking technologies</li>
                        </ul>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">3. How We Use Your Information</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            We use the information we collect to:
                        </p>
                        <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                            <li>Provide and deliver our astrology, Vastu, tarot, and healing services</li>
                            <li>Process your bookings and payments</li>
                            <li>Communicate with you about appointments and services</li>
                            <li>Send you newsletters and updates (with your consent)</li>
                            <li>Improve our website and services</li>
                            <li>Comply with legal obligations</li>
                            <li>Prevent fraud and enhance security</li>
                        </ul>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">4. Information Sharing and Disclosure</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
                        </p>
                        <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                            <li><strong>Service Providers:</strong> With trusted third-party service providers (e.g., PayPal for payment processing) who assist us in operating our website and services.</li>
                            <li><strong>Legal Requirements:</strong> When required by law or to protect our rights, safety, or property.</li>
                            <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets.</li>
                            <li><strong>With Your Consent:</strong> When you explicitly authorize us to share your information.</li>
                        </ul>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">5. Data Security</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            We implement appropriate technical and organizational security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. These measures include:
                        </p>
                        <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                            <li>Secure Socket Layer (SSL) encryption for data transmission</li>
                            <li>Secure payment processing through trusted providers</li>
                            <li>Regular security assessments and updates</li>
                            <li>Limited access to personal information on a need-to-know basis</li>
                        </ul>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">6. Cookies and Tracking Technologies</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            We use cookies and similar tracking technologies to enhance your browsing experience. Cookies are small data files stored on your device that help us:
                        </p>
                        <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                            <li>Remember your preferences and settings</li>
                            <li>Understand how you use our website</li>
                            <li>Improve website performance and functionality</li>
                        </ul>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            You can control cookie settings through your browser preferences. Note that disabling cookies may affect website functionality.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">7. Third-Party Services</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            Our website may contain links to third-party websites or services, including:
                        </p>
                        <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                            <li>PayPal for payment processing</li>
                            <li>Social media platforms (Facebook, WhatsApp)</li>
                            <li>Analytics services</li>
                        </ul>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            We are not responsible for the privacy practices of these third parties. We encourage you to review their privacy policies.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">8. Your Rights and Choices</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            You have the following rights regarding your personal information:
                        </p>
                        <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                            <li><strong>Access:</strong> Request a copy of the personal information we hold about you</li>
                            <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
                            <li><strong>Deletion:</strong> Request deletion of your personal information (subject to legal obligations)</li>
                            <li><strong>Opt-Out:</strong> Unsubscribe from marketing communications at any time</li>
                            <li><strong>Data Portability:</strong> Request your data in a portable format</li>
                        </ul>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            To exercise these rights, please contact us using the information provided below.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">9. Children's Privacy</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            Our services are not intended for children under the age of 18. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information from a child, please contact us immediately.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">10. Data Retention</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            We retain your personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required by law. Consultation records may be retained for professional and legal compliance purposes.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">11. International Data Transfers</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place to protect your information in accordance with this Privacy Policy.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">12. Changes to This Privacy Policy</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of any significant changes by posting the updated policy on this page with a new "Last Updated" date.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">13. Contact Us</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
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
                            By using our website and services, you consent to the collection and use of your information as described in this Privacy Policy.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

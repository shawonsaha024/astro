import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-indigo-600 dark:border-indigo-400">
                <Image
                  src="/images/logo_new.jpeg"
                  alt="Shadhana Occult World Logo"
                  width={40}
                  height={40}
                  className="object-cover w-full h-full"
                />
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">Shadhana Occult World</span>
            </div>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Spiritual guidance, astrology, vastu consultation, and healing services to help you find balance and peace in your life.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/share/1G5LyLDRGb/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors"
                aria-label="Facebook"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '/' },
                { name: 'Services', href: '/#services' },
                { name: 'Pricing', href: '/pricing' },
                { name: 'About Us', href: '/about' },
                { name: 'Contact', href: '/contact' },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 transition-colors flex items-center"
                  >
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 uppercase tracking-wider">Contact Us</h3>
            <address className="not-italic space-y-3">
              <div className="flex items-start">
                <svg className="h-5 w-5 text-indigo-600 dark:text-indigo-400 mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-gray-600 dark:text-gray-300">
                  Rishi Bankim Chandra Municipal Market,<br />
                  B.G. Road, P.O.- Mokdumpur,<br />
                  P.S.- English Bazar, Dist.- Malda,<br />
                  West Bengal, PIN- 732103, India
                </span>
              </div>
              <div className="flex items-center">
                <svg className="h-5 w-5 text-indigo-600 dark:text-indigo-400 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+917384523907" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 transition-colors">
                  +91 73845 23907
                </a>
              </div>
              <div className="flex items-center">
                <svg className="h-5 w-5 text-indigo-600 dark:text-indigo-400 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-2 16h-2v-6h2v6zm-1-6.891c-.607 0-1.1-.496-1.1-1.108 0-.612.492-1.108 1.1-1.108s1.1.497 1.1 1.108c0 .613-.492 1.108-1.1 1.108zm8 6.891h-1.996v-2.861c0-1.881-2.002-1.721-2.002 0v2.861h-2v-6h2v1.093c.872-1.616 4-1.736 4 1.548v3.359z" />
                </svg>
                <a href="https://wa.me/917384523907" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 transition-colors">
                  WhatsApp Us
                </a>
              </div>
            </address>
          </div>

          {/* Business Hours */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 uppercase tracking-wider">Business Hours</h3>
            <ul className="space-y-3">
              {[
                { days: 'Monday - Friday', hours: '9:00 AM - 8:00 PM' },
                { days: 'Saturday', hours: '10:00 AM - 6:00 PM' },
                { days: 'Sunday', hours: 'By Appointment' },
              ].map((item, index) => (
                <li key={index} className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">{item.days}</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">{item.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              © {currentYear} Shadhana Occult World. All rights reserved.
            </p>
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
              <div className="flex gap-4">
                <Link
                  href="/terms"
                  className="text-xs text-gray-600 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors underline-offset-2 hover:underline"
                >
                  Terms & Conditions
                </Link>
                <span className="text-gray-400 dark:text-gray-600">|</span>
                <Link
                  href="/privacy"
                  className="text-xs text-gray-600 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors underline-offset-2 hover:underline"
                >
                  Privacy Policy
                </Link>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-500 text-center">
                Disclaimer: The services provided are for guidance purposes only. Results may vary from person to person.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

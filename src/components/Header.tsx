'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ThemeToggle } from './ThemeToggle';
import { useState } from 'react';

export default function Header({ currentPage = '' }: { currentPage?: string }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/booking', label: 'Booking' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className="w-full bg-white/80 dark:bg-gray-900/80 shadow-sm sticky top-0 z-20 backdrop-blur">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 sm:gap-3">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-indigo-600 dark:border-indigo-400">
            <Image
              src="/images/logo_new.jpeg"
              alt="Shadhana Occult World Logo"
              width={40}
              height={40}
              className="object-cover w-full h-full"
              priority
            />
          </div>
          <span className="text-sm sm:text-lg font-semibold text-indigo-900 dark:text-indigo-100">
            Shadhana Occult World
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-6 text-indigo-800 dark:text-indigo-100 font-medium">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`hover:text-indigo-600 dark:hover:text-indigo-300 transition ${currentPage === item.href.split('?')[0] ? 'font-semibold text-indigo-700 dark:text-indigo-300' : ''
                    }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="flex items-center">
              <ThemeToggle />
            </li>
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-indigo-800 dark:text-indigo-100 p-2 hover:bg-indigo-100 dark:hover:bg-indigo-900 rounded-lg transition"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          <ul className="flex flex-col py-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 text-indigo-800 dark:text-indigo-100 hover:bg-indigo-50 dark:hover:bg-indigo-900/50 transition ${currentPage === item.href.split('?')[0] ? 'font-semibold bg-indigo-50 dark:bg-indigo-900/50' : ''
                    }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
